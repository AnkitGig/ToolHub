"use client";
import {loaders} from "@/registry/loaders";
export default function ToolRunner({slug}:{slug:string}){const T=loaders[slug];return<T/>}
