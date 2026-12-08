import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";

import Contract from "@/models/Contract";
import Lead from "@/models/Lead";
import Property from "@/models/Property";
import { createNotification } from "@/utils/createNotification";

import { SignContract } from "@/modules/contract/application/SignContract";
import { MongoContractRepository } from "@/modules/contract/infrastructure/MongoContractRepository";

export async function POST(request, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);

    // 1. Authentication
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 },
      );
    }

    // 2. Only clients can sign contracts
    if (session.user.role !== "client") {
      return NextResponse.json(
        {
          success: false,
          message: "Only clients can sign contracts.",
        },
        { status: 403 },
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { signature } = body;

    // 3. Validate signature
    if (!signature) {
      return NextResponse.json(
        { success: false, message: "Signature is required." },
        { status: 400 },
      );
    }

    // 4. Find contract
    const existingContract = await Contract.findById(id);

    if (!existingContract) {
      return NextResponse.json(
        { success: false, message: "Contract not found." },
        { status: 404 },
      );
    }

    // 5. Verify contract ownership
    if (String(existingContract.client) !== String(session.user.id)) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to sign this contract.",
        },
        { status: 403 },
      );
    }

    // 6. Only generated contracts can be signed online
    if (existingContract.contractType !== "generated") {
      return NextResponse.json(
        {
          success: false,
          message: "Only generated contracts can be signed here.",
        },
        { status: 400 },
      );
    }

    if (existingContract.status !== "pending_signature") {
      return NextResponse.json(
        {
          success: false,
          message: "This contract is no longer awaiting signature.",
        },
        { status: 400 },
      );
    }

    // 7. Execute signing through the DDD application use case
    const contractRepository = new MongoContractRepository();
    const signContract = new SignContract(contractRepository);

    await signContract.execute({
      contractId: id,
      signature,
    });

    // Fetch the updated Mongoose document.
    // This preserves the existing API response format for the frontend.
    const contract = await Contract.findById(id);

    // 8. Notify the responsible manager
    try {
      await createNotification({
        recipient: contract.manager,
        type: "contract_updated",
        title: "Contract Signed by Client",
        message: `The client has signed contract ${contract.contractNumber}. Please review the signed contract.`,
        link: `/manager/contracts/${contract._id}`,
        metadata: {
          contractId: contract._id,
          contractNumber: contract.contractNumber,
          clientId: contract.client,
          propertyId: contract.property,
          status: "signed",
        },
        sendEmailNotification: true,
      });
    } catch (notificationError) {
      console.error("Contract signed notification error:", notificationError);
    }

    // 9. Mark property as sold
    await Property.findByIdAndUpdate(contract.property, {
      status: "sold",
    });

    const property = await Property.findById(contract.property);

    // 10. Update the related lead
    let lead = null;

    if (contract.lead) {
      lead = await Lead.findById(contract.lead);
    }

    if (!lead && contract.client) {
      lead = await Lead.findOne({
        client: contract.client,
      });
    }

    if (lead && lead.status !== "won") {
      const oldStatus = lead.status;

      lead.leadScore = 100;
      lead.status = "won";

      lead.activities.push({
        type: "status_change",
        message: `Lead marked as won because the client purchased ${property?.title || "the property"}.`,
        oldValue: oldStatus,
        newValue: "won",
        createdAt: new Date(),
      });

      await lead.save();
    }

    return NextResponse.json({
      success: true,
      message: "Contract signed successfully.",
      data: contract,
    });
  } catch (error) {
    console.error("Contract signing error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
