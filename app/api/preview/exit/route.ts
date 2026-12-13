import { draftMode } from "next/headers";
import { NextResponse } from "next/server";

/* Вихід із превʼю. POST і повне перезавантаження: у браузері не лишається сторінок із чернетками. */
export async function POST(request: Request) {
  (await draftMode()).disable();
  return NextResponse.redirect(new URL("/work", request.url), 303);
}
