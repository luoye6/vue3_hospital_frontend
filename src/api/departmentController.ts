// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addDepartment POST /api/department/add */
export async function addDepartmentUsingPost(
  body: API.DepartmentAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/department/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deleteDepartment POST /api/department/delete */
export async function deleteDepartmentUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/department/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getDepartmentVOById GET /api/department/get/vo */
export async function getDepartmentVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDepartmentVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseDepartmentVO_>("/api/department/get/vo", {
    method: "GET",
    params: {
      ...params
    },
    ...(options || {})
  });
}

/** listDepartmentByPage POST /api/department/list/page */
export async function listDepartmentByPageUsingPost(
  body: API.DepartmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDepartment_>("/api/department/list/page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** listDepartmentVOByPage POST /api/department/list/page/vo */
export async function listDepartmentVoByPageUsingPost(
  body: API.DepartmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDepartmentVO_>(
    "/api/department/list/page/vo",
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

/** listMyDepartmentVOByPage POST /api/department/my/list/page/vo */
export async function listMyDepartmentVoByPageUsingPost(
  body: API.DepartmentQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageDepartmentVO_>(
    "/api/department/my/list/page/vo",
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

/** updateDepartment POST /api/department/update */
export async function updateDepartmentUsingPost(
  body: API.DepartmentUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/department/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
