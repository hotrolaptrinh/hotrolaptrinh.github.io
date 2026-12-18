import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPublishedProjects } from '../lib/catalog';

export async function GET(context) {
	// Chỉ sản phẩm published mới vào RSS.
	const posts = (await getPublishedProjects()).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.desc || post.data.title,
			pubDate: post.data.date,
			link: `/products/${post.slug}/`,
		})),
	});
}
