"use client";
import { useParams } from "next/navigation";
import { useResource } from "@/lib/hooks";
import type { PublicProfile } from "@/lib/types";
import { State } from "@/components/UI";
import ProfileContent from "@/components/ProfileContent";
export default function PublicProfilePage(){const {id}=useParams<{id:string}>();const profile=useResource<PublicProfile>(`/api/users/${encodeURIComponent(id)}`);return <section className="page-section"><State loading={profile.loading} error={profile.error} retry={profile.refresh}/>{profile.data&&<ProfileContent data={profile.data}/>}</section>;}
