import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

// Обробник створюємо під час запиту, а не під час імпорту: у GitHub-режимі без змінних
// KEYSTATIC_* makeRouteHandler кидає помилку, і збірка сайту не пройшла б.
export function GET(request: Request) {
  return makeRouteHandler({ config }).GET(request);
}

export function POST(request: Request) {
  return makeRouteHandler({ config }).POST(request);
}
