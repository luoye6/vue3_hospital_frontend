declare namespace API {
  type Appointment = {
    appointmentNumber?: number;
    appointmentStatus?: number;
    cancelReason?: string;
    createTime?: string;
    doctorScheduleId?: number;
    id?: number;
    isDelete?: number;
    patientId?: number;
    payStatus?: number;
    paymentAmount?: number;
    symptomDescription?: string;
    updateTime?: string;
  };

  type AppointmentAddRequest = {
    appointmentNumber?: number;
    appointmentStatus?: number;
    cancelReason?: string;
    doctorScheduleId?: number;
    patientId?: number;
    payStatus?: number;
    paymentAmount?: number;
    symptomDescription?: string;
  };

  type AppointmentQueryRequest = {
    appointmentNumber?: number;
    appointmentStatus?: number;
    cancelReason?: string;
    current?: number;
    doctorScheduleId?: number;
    id?: number;
    pageSize?: number;
    patientId?: number;
    payStatus?: number;
    paymentAmount?: number;
    sortField?: string;
    sortOrder?: string;
    symptomDescription?: string;
  };

  type AppointmentUpdateRequest = {
    appointmentNumber?: number;
    appointmentStatus?: number;
    cancelReason?: string;
    doctorScheduleId?: number;
    id?: number;
    patientId?: number;
    payStatus?: number;
    paymentAmount?: number;
    symptomDescription?: string;
  };

  type AppointmentVO = {
    appointmentNumber?: number;
    appointmentStatus?: number;
    cancelReason?: string;
    createTime?: string;
    doctorScheduleId?: number;
    id?: number;
    patientId?: number;
    payStatus?: number;
    paymentAmount?: number;
    symptomDescription?: string;
    updateTime?: string;
  };

  type Barrage = {
    createTime?: string;
    id?: number;
    isDelete?: number;
    isSelected?: number;
    message?: string;
    updateTime?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageAddRequest = {
    message?: string;
    userAvatar?: string;
  };

  type BarrageQueryRequest = {
    createTime?: string;
    current?: number;
    id?: number;
    isSelected?: number;
    message?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    updateTime?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageUpdateRequest = {
    id?: number;
    isSelected?: number;
    message?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageVO = {
    id?: number;
    isSelected?: number;
    message?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BaseResponseAppointmentVO_ = {
    code?: number;
    data?: AppointmentVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseBarrageVO_ = {
    code?: number;
    data?: BarrageVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseBoolean_ = {
    code?: number;
    data?: boolean;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseCommentVO_ = {
    code?: number;
    data?: CommentVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseDepartmentVO_ = {
    code?: number;
    data?: DepartmentVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseDoctorScheduleVO_ = {
    code?: number;
    data?: DoctorScheduleVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseDoctorVO_ = {
    code?: number;
    data?: DoctorVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseInt_ = {
    code?: number;
    data?: number;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListCommentVO_ = {
    code?: number;
    data?: CommentVO[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListDoctorScheduleRankVO_ = {
    code?: number;
    data?: DoctorScheduleRankVO[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListMapStringObject_ = {
    code?: number;
    data?: MapStringObject_[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListMyCommentVO_ = {
    code?: number;
    data?: MyCommentVO[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseLoginUserVO_ = {
    code?: number;
    data?: LoginUserVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseLong_ = {
    code?: number;
    data?: number;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseNoticeVO_ = {
    code?: number;
    data?: NoticeVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageAppointment_ = {
    code?: number;
    data?: PageAppointment_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageAppointmentVO_ = {
    code?: number;
    data?: PageAppointmentVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageBarrage_ = {
    code?: number;
    data?: PageBarrage_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageBarrageVO_ = {
    code?: number;
    data?: PageBarrageVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageComment_ = {
    code?: number;
    data?: PageComment_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageCommentVO_ = {
    code?: number;
    data?: PageCommentVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDepartment_ = {
    code?: number;
    data?: PageDepartment_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDepartmentVO_ = {
    code?: number;
    data?: PageDepartmentVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDoctor_ = {
    code?: number;
    data?: PageDoctor_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDoctorSchedule_ = {
    code?: number;
    data?: PageDoctorSchedule_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDoctorScheduleVO_ = {
    code?: number;
    data?: PageDoctorScheduleVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageDoctorVO_ = {
    code?: number;
    data?: PageDoctorVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageNotice_ = {
    code?: number;
    data?: PageNotice_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageNoticeVO_ = {
    code?: number;
    data?: PageNoticeVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePost_ = {
    code?: number;
    data?: PagePost_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePostVO_ = {
    code?: number;
    data?: PagePostVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePrescription_ = {
    code?: number;
    data?: PagePrescription_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePrescriptionVO_ = {
    code?: number;
    data?: PagePrescriptionVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUser_ = {
    code?: number;
    data?: PageUser_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserAiMessage_ = {
    code?: number;
    data?: PageUserAiMessage_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserAiMessageVO_ = {
    code?: number;
    data?: PageUserAiMessageVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserVO_ = {
    code?: number;
    data?: PageUserVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePostVO_ = {
    code?: number;
    data?: PostVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePrescriptionVO_ = {
    code?: number;
    data?: PrescriptionVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseString_ = {
    code?: number;
    data?: string;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUser_ = {
    code?: number;
    data?: User;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserAiMessage_ = {
    code?: number;
    data?: UserAiMessage;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserAiMessageVO_ = {
    code?: number;
    data?: UserAiMessageVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserVO_ = {
    code?: number;
    data?: UserVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type bookAppointmentUsingPOSTParams = {
    /** doctorScheduleId */
    doctorScheduleId: number;
    /** patientId */
    patientId: number;
    /** paymentAmount */
    paymentAmount: number;
    /** symptomDescription */
    symptomDescription: string;
  };

  type cancelAppointmentUsingPOSTParams = {
    /** cancelReason */
    cancelReason: string;
    /** id */
    id: number;
  };

  type checkUsingGETParams = {
    /** echostr */
    echostr?: string;
    /** nonce */
    nonce?: string;
    /** signature */
    signature?: string;
    /** timestamp */
    timestamp?: string;
  };

  type Comment = {
    ancestorId?: number;
    content?: string;
    createTime?: string;
    id?: number;
    isDelete?: number;
    parentId?: number;
    postId?: number;
    updateTime?: string;
    userId?: number;
  };

  type CommentAddRequest = {
    content?: string;
    parentId?: number;
    postId?: number;
  };

  type CommentEditRequest = {
    content?: string;
    id?: number;
  };

  type CommentQueryRequest = {
    ancestorId?: number;
    content?: string;
    current?: number;
    id?: number;
    pageSize?: number;
    parentId?: number;
    postId?: number;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type CommentUpdateRequest = {
    content?: string;
    id?: number;
    parentId?: number;
    postId?: number;
    userId?: number;
  };

  type CommentVO = {
    ancestorId?: number;
    content?: string;
    createTime?: string;
    id?: number;
    parentId?: number;
    postId?: number;
    repliedUser?: UserVO;
    replies?: CommentVO[];
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type DeleteRequest = {
    id?: number;
  };

  type Department = {
    createTime?: string;
    departmentDescription?: string;
    departmentName?: string;
    id?: number;
    isDelete?: number;
    isEnabled?: number;
    updateTime?: string;
  };

  type DepartmentAddRequest = {
    departmentDescription?: string;
    departmentName?: string;
  };

  type DepartmentQueryRequest = {
    current?: number;
    departmentDescription?: string;
    departmentName?: string;
    id?: number;
    isEnabled?: number;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
  };

  type DepartmentUpdateRequest = {
    departmentDescription?: string;
    departmentName?: string;
    id?: number;
    isEnabled?: number;
  };

  type DepartmentVO = {
    createTime?: string;
    departmentDescription?: string;
    departmentName?: string;
    id?: number;
    isEnabled?: number;
    updateTime?: string;
  };

  type Doctor = {
    createTime?: string;
    departmentId?: number;
    doctorAvatar?: string;
    doctorDescription?: string;
    doctorName?: string;
    doctorSex?: string;
    doctorTitle?: string;
    id?: number;
    isDelete?: number;
    isEnabled?: number;
    updateTime?: string;
  };

  type DoctorAddRequest = {
    departmentId?: number;
    doctorAvatar?: string;
    doctorDescription?: string;
    doctorName?: string;
    doctorSex?: string;
    doctorTitle?: string;
    isEnabled?: number;
  };

  type DoctorQueryRequest = {
    current?: number;
    departmentId?: number;
    doctorDescription?: string;
    doctorName?: string;
    doctorTitle?: string;
    id?: number;
    isEnabled?: number;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
  };

  type DoctorSchedule = {
    alreadyAppointment?: number;
    createTime?: string;
    doctorId?: number;
    id?: number;
    isDelete?: number;
    isEnabled?: number;
    maxAppointment?: number;
    scheduleDate?: string;
    timeSlot?: string;
    updateTime?: string;
  };

  type DoctorScheduleAddRequest = {
    alreadyAppointment?: number;
    doctorId?: number;
    isEnabled?: number;
    maxAppointment?: number;
    scheduleDate?: string;
    timeSlot?: string;
  };

  type DoctorScheduleQueryRequest = {
    alreadyAppointment?: number;
    current?: number;
    doctorId?: number;
    id?: number;
    isEnabled?: number;
    maxAppointment?: number;
    pageSize?: number;
    scheduleDate?: string;
    sortField?: string;
    sortOrder?: string;
    timeSlot?: string;
  };

  type DoctorScheduleRankVO = {
    doctorId?: number;
    doctorName?: string;
    scheduleCount?: number;
  };

  type DoctorScheduleUpdateRequest = {
    alreadyAppointment?: number;
    doctorId?: number;
    id?: number;
    isEnabled?: number;
    maxAppointment?: number;
    scheduleDate?: string;
    timeSlot?: string;
  };

  type DoctorScheduleVO = {
    alreadyAppointment?: number;
    createTime?: string;
    doctorId?: number;
    id?: number;
    isEnabled?: number;
    maxAppointment?: number;
    scheduleDate?: string;
    timeSlot?: string;
    updateTime?: string;
  };

  type DoctorUpdateRequest = {
    departmentId?: number;
    doctorAvatar?: string;
    doctorDescription?: string;
    doctorName?: string;
    doctorSex?: string;
    doctorTitle?: string;
    id?: number;
    isEnabled?: number;
  };

  type DoctorVO = {
    createTime?: string;
    departmentId?: number;
    doctorAvatar?: string;
    doctorDescription?: string;
    doctorName?: string;
    doctorSex?: string;
    doctorTitle?: string;
    id?: number;
    isEnabled?: number;
    updateTime?: string;
  };

  type getAppointmentCalendarDataUsingGETParams = {
    /** patientId */
    patientId: number;
  };

  type getAppointmentVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getBarrageVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getCommentByPostIdUsingGETParams = {
    /** postId */
    postId?: number;
  };

  type getCommentVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getDepartmentVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getDoctorScheduleVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getDoctorVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getNoticeVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getPostVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getPrescriptionVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserAiMessageVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type LoginUserVO = {
    balance?: number;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type MapStringObject_ = true;

  type MyCommentVO = {
    content?: string;
    id?: number;
    postContent?: string;
    postId?: number;
    postTitle?: string;
    updateTime?: string;
  };

  type Notice = {
    createTime?: string;
    id?: number;
    isDelete?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    updateTime?: string;
  };

  type NoticeAddRequest = {
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
  };

  type NoticeQueryRequest = {
    current?: number;
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
  };

  type NoticeUpdateRequest = {
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
  };

  type NoticeVO = {
    createTime?: string;
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    updateTime?: string;
    user?: UserVO;
  };

  type OrderItem = {
    asc?: boolean;
    column?: string;
  };

  type PageAppointment_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Appointment[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageAppointmentVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: AppointmentVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageBarrage_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Barrage[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageBarrageVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: BarrageVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageComment_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Comment[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageCommentVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: CommentVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDepartment_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Department[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDepartmentVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: DepartmentVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDoctor_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Doctor[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDoctorSchedule_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: DoctorSchedule[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDoctorScheduleVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: DoctorScheduleVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageDoctorVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: DoctorVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageNotice_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Notice[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageNoticeVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: NoticeVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePost_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Post[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePostVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: PostVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePrescription_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Prescription[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePrescriptionVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: PrescriptionVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUser_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: User[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserAiMessage_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserAiMessage[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserAiMessageVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserAiMessageVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type Post = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    id?: number;
    isDelete?: number;
    tags?: string;
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    userId?: number;
  };

  type PostAddRequest = {
    content?: string;
    tags?: string[];
    title?: string;
  };

  type PostEditRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostFavourAddRequest = {
    postId?: number;
  };

  type PostFavourQueryRequest = {
    current?: number;
    pageSize?: number;
    postQueryRequest?: PostQueryRequest;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type PostQueryRequest = {
    content?: string;
    current?: number;
    favourUserId?: number;
    id?: number;
    notId?: number;
    orTags?: string[];
    pageSize?: number;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    tags?: string[];
    title?: string;
    userId?: number;
  };

  type PostThumbAddRequest = {
    postId?: number;
  };

  type PostUpdateRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostVO = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    hasFavour?: boolean;
    hasThumb?: boolean;
    id?: number;
    tagList?: string[];
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type Prescription = {
    appointmentId?: number;
    createTime?: string;
    diagnosticResult?: string;
    id?: number;
    isDelete?: number;
    patientId?: number;
    precautions?: string;
    prescriptionContent?: string;
    updateTime?: string;
  };

  type PrescriptionAddRequest = {
    appointmentId?: number;
    diagnosticResult?: string;
    patientId?: number;
    precautions?: string;
    prescriptionContent?: string;
  };

  type PrescriptionQueryRequest = {
    appointmentId?: number;
    current?: number;
    diagnosticResult?: string;
    id?: number;
    pageSize?: number;
    patientId?: number;
    precautions?: string;
    prescriptionContent?: string;
    sortField?: string;
    sortOrder?: string;
  };

  type PrescriptionUpdateRequest = {
    appointmentId?: number;
    diagnosticResult?: string;
    id?: number;
    patientId?: number;
    precautions?: string;
    prescriptionContent?: string;
  };

  type PrescriptionVO = {
    appointmentId?: number;
    createTime?: string;
    diagnosticResult?: string;
    id?: number;
    patientId?: number;
    precautions?: string;
    prescriptionContent?: string;
    updateTime?: string;
  };

  type uploadFileUsingPOSTParams = {
    biz?: string;
  };

  type User = {
    aiRemainNumber?: number;
    balance?: number;
    createTime?: string;
    editTime?: string;
    id?: number;
    identity?: string;
    isDelete?: number;
    mpOpenId?: string;
    unionId?: string;
    updateTime?: string;
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userPassword?: string;
    userPhone?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserAddRequest = {
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userRole?: string;
  };

  type UserAiMessage = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    isDelete?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageAddRequest = {
    aiGenerateText?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageEditRequest = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageQueryRequest = {
    aiGenerateText?: string;
    createTime?: string;
    current?: number;
    id?: number;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageUpdateRequest = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageVO = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type userLoginByWxOpenUsingGETParams = {
    /** code */
    code: string;
  };

  type UserLoginRequest = {
    userAccount?: string;
    userPassword?: string;
  };

  type UserQueryRequest = {
    aiRemainNumber?: number;
    balance?: number;
    current?: number;
    id?: number;
    mpOpenId?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    unionId?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserRegisterRequest = {
    checkPassword?: string;
    userAccount?: string;
    userPassword?: string;
  };

  type UserUpdateMyRequest = {
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
  };

  type UserUpdateRequest = {
    aiRemainNumber?: number;
    balance?: number;
    id?: number;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserVO = {
    aiRemainNumber?: number;
    balance?: number;
    createTime?: string;
    id?: number;
    userAvatar?: string;
    userName?: string;
    userPhone?: string;
    userProfile?: string;
    userRole?: string;
  };
}
