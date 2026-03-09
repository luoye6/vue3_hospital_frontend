// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addDoctor POST /api/doctor/add */
export async function addDoctorUsingPost(
  body: API.DoctorAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/doctor/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deleteDoctor POST /api/doctor/delete */
export async function deleteDoctorUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/doctor/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getDoctorVOById GET /api/doctor/get/vo */
export async function getDoctorVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDoctorVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseDoctorVO_>("/api/doctor/get/vo", {
    method: "GET",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** listDoctorByPage POST /api/doctor/list/page */
export async function listDoctorByPageUsingPost(
  body: API.DoctorQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctor_>("/api/doctor/list/page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** listDoctorVOByPage POST /api/doctor/list/page/vo */
export async function listDoctorVoByPageUsingPost(
  body: API.DoctorQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctorVO_>("/api/doctor/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** listMyDoctorVOByPage POST /api/doctor/my/list/page/vo */
export async function listMyDoctorVoByPageUsingPost(
  body: API.DoctorQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctorVO_>("/api/doctor/my/list/page/vo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** updateDoctor POST /api/doctor/update */
export async function updateDoctorUsingPost(
  body: API.DoctorUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/doctor/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
