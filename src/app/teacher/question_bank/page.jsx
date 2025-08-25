'use client';
import React, { useEffect } from 'react';
import QuestionBank from '../../components/teacher/QuestionBank';
import '../../../../public/style/teacher.css';
import axiosInstance from '../../auth';
export default function Question() {

  return <QuestionBank />;
}
