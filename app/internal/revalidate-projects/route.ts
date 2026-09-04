import {NextRequest, NextResponse} from "next/server";
import {revalidatePath} from "next/cache";

export async function POST(request: NextRequest){
  const token=request.headers.get("authorization");
  if(!process.env.INTERNAL_API_TOKEN||token!==`Bearer ${process.env.INTERNAL_API_TOKEN}`)return new NextResponse(null,{status:401});
  for(const path of ["/","/tools/","/games/","/about/","/changelog/","/sitemap.xml"])revalidatePath(path);
  revalidatePath("/projects/[slug]/","page");
  return NextResponse.json({revalidated:true});
}