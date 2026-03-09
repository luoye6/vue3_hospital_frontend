// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addPrescription POST /api/prescription/add */
export async function addPrescriptionUsingPost(
  body: API.PrescriptionAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/prescription/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deletePrescription POST /api/prescription/delete */
export async function deletePrescriptionUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/prescription/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getPrescriptionVOById GET /api/prescription/get/vo */
export async function getPrescriptionVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getPrescriptionVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePrescriptionVO_>("/api/prescription/get/vo", {
    method: "GET",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** listPrescriptionByPage POST /api/prescription/list/page */
export async function listPrescriptionByPageUsingPost(
  body: API.PrescriptionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePagePrescription_>(
    "/api/prescription/list/page",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** listPrescriptionVOByPage POST /api/prescription/list/page/vo */
export async function listPrescriptionVoByPageUsingPost(
  body: API.PrescriptionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePagePrescriptionVO_>(
    "/api/prescription/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** listMyPrescriptionVOByPage POST /api/prescription/my/list/page/vo */
export async function listMyPrescriptionVoByPageUsingPost(
  body: API.PrescriptionQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePagePrescriptionVO_>(
    "/api/prescription/my/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** updatePrescription POST /api/prescription/update */
export async function updatePrescriptionUsingPost(
  body: API.PrescriptionUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/prescription/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
