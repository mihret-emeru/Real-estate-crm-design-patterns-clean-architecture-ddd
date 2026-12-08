import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Contract from "@/models/Contract";
import Property from "@/models/Property";
import { createNotification } from "@/utils/createNotification";
import { CompleteContract } from "@/modules/contract/application/CompleteContract";
import { CancelContract } from "@/modules/contract/application/CancelContract";
import { MongoContractRepository } from "@/modules/contract/infrastructure/MongoContractRepository";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    console.log("Contract ID:", id);

    const contract = await Contract.findById(id)
      .populate("client", "name email phone")
      .populate("lead", "fullName email phone status")
      .populate("property", "title price")
      .populate("manager", "name email");

    console.log(contract);

    if (!contract) {
      return NextResponse.json(
        {
          success: false,
          message: "Contract not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json({
      success: true,
      data: contract,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await request.json();
    let contract = await Contract.findById(id);

    if (!contract) {
      return NextResponse.json(
        {
          success: false,
          message: "Contract not found",
        },
        {
          status: 404,
        },
      );
    }

    // ==========================================
    // Update contract
    // ==========================================
    const previousStatus = contract.status;
    const requestedStatus = body.status;

    if (requestedStatus === "completed" || requestedStatus === "cancelled") {
      // Preserve other contract field updates.
      const { status, ...otherUpdates } = body;

      Object.assign(contract, otherUpdates);

      await contract.save();

      const contractRepository = new MongoContractRepository();

      if (requestedStatus === "completed") {
        const completeContract = new CompleteContract(contractRepository);

        await completeContract.execute(id);
      }

      if (requestedStatus === "cancelled") {
        const cancelContract = new CancelContract(contractRepository);

        await cancelContract.execute(id);
      }

      // Retrieve the updated Mongoose document.
      contract = await Contract.findById(id);

      if (!contract) {
        throw new Error("Contract not found after updating.");
      }
    } else {
      // Preserve the existing behavior for other updates.
      Object.assign(contract, body);

      await contract.save();
    }

    // Notify the client about contract cancellation or updates.
    if (contract.client) {
      try {
        if (contract.status === "cancelled" && previousStatus !== "cancelled") {
          await createNotification({
            recipient: contract.client,
            type: "contract_updated",
            title: "Contract Cancelled",
            message: `Your contract (${contract.contractNumber}) has been cancelled. Please contact the manager if you need further information.`,
            link: "/client/contracts",
            metadata: {
              contractId: contract._id,
              contractNumber: contract.contractNumber,
              propertyId: contract.property,
              status: "cancelled",
            },
            sendEmailNotification: true,
          });
        } else if (
          contract.status !== "cancelled" &&
          previousStatus !== "cancelled"
        ) {
          await createNotification({
            recipient: contract.client,
            type: "contract_updated",
            title: "Contract Updated",
            message: `Your contract (${contract.contractNumber}) has been updated. Please review the latest details.`,
            link: "/client/contracts",
            metadata: {
              contractId: contract._id,
              contractNumber: contract.contractNumber,
              propertyId: contract.property,
              status: contract.status,
            },
            sendEmailNotification: true,
          });
        }
      } catch (notificationError) {
        console.error("Contract notification error:", notificationError);
      }
    }

    // ==========================================
    // Update property according to contract status
    // ==========================================

    const property = await Property.findById(contract.property);

    if (property) {
      if (contract.status === "pending_signature") {
        property.status = "reserved";
      }

      if (contract.status === "signed" || contract.status === "completed") {
        property.status = "sold";
      }

      if (contract.status === "cancelled") {
        property.status = "available";
      }

      await property.save();
    }

    return NextResponse.json({
      success: true,
      data: contract,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const contract = await Contract.findById(id);

    if (!contract) {
      return NextResponse.json(
        {
          success: false,
          message: "Contract not found",
        },
        {
          status: 404,
        },
      );
    }

    await Contract.findByIdAndDelete(id);

    await Property.findByIdAndUpdate(contract.property, {
      status: "available",
    });
    return NextResponse.json({
      success: true,
      message: "Contract deleted successfully and property is available again.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
