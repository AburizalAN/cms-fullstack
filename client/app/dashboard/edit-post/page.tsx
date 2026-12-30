"use client";

import { Suspense } from "react";
import CreatePost from "@/components/features/dashboard/CreatePost";
import withAuth from "@/hocs/withAuth";

const Page = (props: any) => {
  return (
    <Suspense fallback={null}><CreatePost {...props} /></Suspense>
  )
}

export default withAuth(Page);