// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addAppointment POST /api/appointment/add */
export async function addAppointmentUsingPost(
  body: API.AppointmentAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/appointment/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** bookAppointment POST /api/appointment/appointment */
export async function bookAppointmentUsingPost(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.bookAppointmentUsingPOSTParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/appointment/appointment", {
    method: "POST",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** getAppointmentCalendarData GET /api/appointment/calendarData */
export async function getAppointmentCalendarDataUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getAppointmentCalendarDataUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListMapStringObject_>(
    "/api/appointment/calendarData",
    {
      method: "GET",
      params: {
        ...params
      },
      ...(options || {})
    }
  );
}

/** cancelAppointment POST /api/appointment/cancel */
export async function cancelAppointmentUsingPost(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.cancelAppointmentUsingPOSTParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/appointment/cancel", {
    method: "POST",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** deleteAppointment POST /api/appointment/delete */
export async function deleteAppointmentUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/appointment/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getAppointmentVOById GET /api/appointment/get/vo */
export async function getAppointmentVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getAppointmentVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseAppointmentVO_>("/api/appointment/get/vo", {
    method: "GET",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** listAppointmentByPage POST /api/appointment/list/page */
export async function listAppointmentByPageUsingPost(
  body: API.AppointmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageAppointment_>(
    "/api/appointment/list/page",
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

/** listAppointmentVOByPage POST /api/appointment/list/page/vo */
export async function listAppointmentVoByPageUsingPost(
  body: API.AppointmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageAppointmentVO_>(
    "/api/appointment/list/page/vo",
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

/** listMyAppointmentVOByPage POST /api/appointment/my/list/page/vo */
export async function listMyAppointmentVoByPageUsingPost(
  body: API.AppointmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageAppointmentVO_>(
    "/api/appointment/my/list/page/vo",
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

/** updateAppointment POST /api/appointment/update */
export async function updateAppointmentUsingPost(
  body: API.AppointmentUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/appointment/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
