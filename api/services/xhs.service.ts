// 小红书热门攻略服务

import { getXhsGuides } from '../data/xhsGuides.js';
import { parseDestination } from '../data/destinations.js';
import type { XhsGuide, XhsGuidesResponse } from '../../shared/types.js';

export function listXhsGuides(
  destination: string,
  limit = 5,
  sort: 'likes' | 'default' = 'likes',
): XhsGuidesResponse {
  const { city } = parseDestination(destination);
  const guides: XhsGuide[] = getXhsGuides(city, limit, sort);
  return { source: 'api', guides };
}
