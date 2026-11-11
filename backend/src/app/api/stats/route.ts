import { NextRequest,NextResponse } from 'next/server';
import { db } from '@/lib/db';import {guard,fail} from '@/lib/http';
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const [jobs,searches,applications]=await Promise.all([db.job.count(),db.search.count(),db.application.count()]);return NextResponse.json({jobs,searches,applications})}catch(e){return fail(e)}}
