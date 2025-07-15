import axiosInstance from "../../../auth";

export async function reportIssueApi({
  studentData,
  reportedQuestionId,
  popupType,
  reviewChapterName,
  reviewTopicName,
  reviewSubjectName,
  description,
}) {
  let questionValue = `RI - ${studentData?.student_id}`;
  let quiz_type =
    popupType === "Quest"
      ? "PE"
      : popupType === "Milestone"
      ? "CLT"
      : popupType === "Readiness"
      ? "CRQ"
      : "";

  const formData = new FormData();
  formData.append("userid", studentData?.student_id || "");
  formData.append("class", studentData?.section_name || "");
  formData.append("is_parent", "No");
  formData.append("email", studentData?.email || "");
  formData.append("school", studentData?.school_name || "");
  formData.append("chapter", reviewChapterName || "");
  formData.append("topic", reviewTopicName || "");
  formData.append("activities", quiz_type || "");
  formData.append("subject", questionValue || "");
  formData.append("status", "Open");
  formData.append("priority", "");
  formData.append("interface", "Student Application");
  formData.append("issue_type", "Content");
  formData.append("name", studentData?.first_name + studentData?.last_name);
  formData.append("description", description || "");
  formData.append("subjects", reviewSubjectName || "");

  return axiosInstance.post("/onboarding/add_ticket/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}