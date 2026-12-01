"use server";

import { cloudinary } from "@/lib/cloudinary";
import {
  cloudinary_api_key,
  cloudinary_api_secret,
  cloudinary_cloud_name,
} from "@/lib/envs";
import { CARPETA_CLOUDINARY_DENUNCIAS } from "../constants/denuncias.constants";
import type { FirmaSubidaCloudinary } from "../types";

export async function generarFirmaEvidenciaAction(
  resourceType: "image" | "video" | "raw",
): Promise<
  | { success: true; data: FirmaSubidaCloudinary }
  | { success: false; error: string }
> {
  if (
    resourceType !== "image" &&
    resourceType !== "video" &&
    resourceType !== "raw"
  ) {
    return { success: false, error: "Tipo de recurso no soportado." };
  }
  if (!cloudinary_api_secret || !cloudinary_api_key || !cloudinary_cloud_name) {
    return {
      success: false,
      error: "No se pudo conectar al servidor de carga multimedia",
    };
  }
  try {
    const timestamp = Math.round(Date.now() / 1000);
    const paramsToSign: Record<string, string | number | boolean> = {
      folder: CARPETA_CLOUDINARY_DENUNCIAS,
      timestamp,
    };

    const eager =
      resourceType === "video"
        ? "q_auto:good,vc_auto,w_1280,c_limit"
        : undefined;

    if (eager) {
      paramsToSign.eager = eager;
      paramsToSign.eager_async = true;
    }

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      cloudinary_api_secret,
    );

    return {
      success: true,
      data: {
        signature,
        timestamp,
        apiKey: cloudinary_api_key,
        cloudName: cloudinary_cloud_name,
        folder: CARPETA_CLOUDINARY_DENUNCIAS,
        resourceType,
        eager,
      },
    };
  } catch {
    return {
      success: false,
      error: "No se pudo preparar la carga segura de evidencias.",
    };
  }
}
