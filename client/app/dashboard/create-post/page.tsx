"use client";

import { Suspense } from "react";
import CreatePost from "@/components/features/dashboard/CreatePost";
import withAuth from "@/hocs/withAuth";

const Page = () => {
  return (
    <Suspense fallback={null}><CreatePost /></Suspense>
  )
}

export default withAuth(Page);