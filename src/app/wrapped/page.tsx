"use client"
 import { Suspense } from "react"
 import Wrapped from "./WrappedClient"
 import LoadingScreen from "@/components/LoadingScreen"

 const dynamic = 'force-dynamic';

 export  default function Page()  {
  return (
    <Suspense fallback={<LoadingScreen messages={["Packing your Data", "Cooking your Data", "Unwrapping your Data"]}/>}>
      <Wrapped/>
    </Suspense>
  )
 }