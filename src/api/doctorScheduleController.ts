// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addDoctorSchedule POST /api/doctorSchedule/add */
export async function addDoctorScheduleUsingPost(
  body: API.DoctorScheduleAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/doctorSchedule/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deleteDoctorSchedule POST /api/doctorSchedule/delete */
export async function deleteDoctorScheduleUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/doctorSchedule/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getDoctorScheduleVOById GET /api/doctorSchedule/get/vo */
export async function getDoctorScheduleVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDoctorScheduleVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseDoctorScheduleVO_>(
    "/api/doctorSchedule/get/vo",
    {
      method: "GET",
      params: {
        ...params
      },
      ...(options || {})
    }
  );
}

/** listDoctorScheduleByPage POST /api/doctorSchedule/list/page */
export async function listDoctorScheduleByPageUsingPost(
  body: API.DoctorScheduleQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctorSchedule_>(
    "/api/doctorSchedule/list/page",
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

/** listDoctorScheduleVOByPage POST /api/doctorSchedule/list/page/vo */
export async function listDoctorScheduleVoByPageUsingPost(
  body: API.DoctorScheduleQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctorScheduleVO_>(
    "/api/doctorSchedule/list/page/vo",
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

/** listMyDoctorScheduleVOByPage POST /api/doctorSchedule/my/list/page/vo */
export async function listMyDoctorScheduleVoByPageUsingPost(
  body: API.DoctorScheduleQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDoctorScheduleVO_>(
    "/api/doctorSchedule/my/list/page/vo",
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

/** getDoctorScheduleRankTop10 GET /api/doctorSchedule/rank/top10 */
export async function getDoctorScheduleRankTop10UsingGet(options?: {
  [key: string]: any;
}) {
  return request<API.BaseResponseListDoctorScheduleRankVO_>(
    "/api/doctorSchedule/rank/top10",
    {
      method: "GET",
      ...(options || {})
    }
  );
}

/** updateDoctorSchedule POST /api/doctorSchedule/update */
export async function updateDoctorScheduleUsingPost(
  body: API.DoctorScheduleUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/doctorSchedule/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
