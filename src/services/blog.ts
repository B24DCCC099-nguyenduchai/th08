export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  tags: string[];
  createdAt: string;
  views: number;
}

const STORAGE_KEY = 'umi_blog_posts';

const createSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const defaultPosts: BlogPost[] = [
  {
    _id: '1',
    title: 'Khởi động blog cá nhân với React và Umi',
    slug: 'khoi-dong-blog-ca-nhan-voi-react-va-umi',
    summary: 'Hướng dẫn tạo blog đơn giản dùng Umi, DVA và localStorage để lưu trữ nội dung.',
    content:
      'Blog này được xây dựng để lưu trữ bài viết, quản lý thẻ và hiển thị chi tiết.\n\n### Tính năng\n- Lưu trữ bài viết bằng localStorage\n- Tìm kiếm và lọc theo thẻ\n- Quản lý bài viết và thẻ trong Admin\n\n```js\nconsole.log(\'Hello blog\');\n```',
    tags: ['react', 'umi', 'blog'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    views: 28,
  },
  {
    _id: '2',
    title: 'Tối ưu giao diện và bộ lọc nội dung',
    slug: 'toi-uu-giao-dien-va-bo-loc-noi-dung',
    summary: 'Sử dụng Ant Design để tối ưu trải nghiệm, lọc bài viết theo tìm kiếm và thẻ.',
    content:
      'Hệ thống blog được xây dựng với Ant Design để dễ triển khai giao diện.\n\n### Lọc bài viết\nBạn có thể tìm kiếm theo tiêu đề hoặc lọc theo thẻ.\n\n[Đọc thêm về Ant Design](https://ant.design)',
    tags: ['antd', 'frontend'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    views: 19,
  },
  {
    _id: '3',
    title: 'Quản lý thẻ và danh mục bài viết',
    slug: 'quan-ly-the-va-danh-muc-bai-viet',
    summary: 'Thẻ giúp phân loại nội dung, dễ dàng mở rộng hệ thống quản lý bài viết sau này.',
    content:
      'Mỗi bài viết có thể chứa nhiều thẻ.\n\nThiết kế này cho phép bạn tìm lại nội dung nhanh hơn và xây dựng trang Blog rõ ràng.',
    tags: ['tag', 'management'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    views: 24,
  },
];

const getStoragePosts = (): BlogPost[] => {
  if (typeof window === 'undefined') return defaultPosts;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
    return defaultPosts;
  }
  try {
    return JSON.parse(stored) as BlogPost[];
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
    return defaultPosts;
  }
};

const saveStoragePosts = (posts: BlogPost[]) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
};

export const getAllPosts = async (): Promise<BlogPost[]> => {
  return getStoragePosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getPostBySlug = async (slug: string): Promise<BlogPost | undefined> => {
  return getStoragePosts().find((item) => item.slug === slug);
};

export const getAllTags = async (): Promise<string[]> => {
  const posts = getStoragePosts();
  return Array.from(new Set(posts.flatMap((item) => item.tags))).sort();
};

export const savePost = async (payload: Partial<BlogPost>): Promise<BlogPost[]> => {
  const posts = getStoragePosts();
  const now = new Date().toISOString();
  if (payload._id) {
    const index = posts.findIndex((item) => item._id === payload._id);
    if (index >= 0) {
      posts[index] = {
        ...posts[index],
        title: payload.title ?? posts[index].title,
        summary: payload.summary ?? posts[index].summary,
        content: payload.content ?? posts[index].content,
        tags: payload.tags ?? posts[index].tags,
        createdAt: payload.createdAt ?? posts[index].createdAt,
      };
    }
  } else {
    const newPost: BlogPost = {
      _id: `${Date.now()}`,
      title: payload.title ?? 'Untitled',
      slug: createSlug(payload.title ?? 'untitled-blog-post'),
      summary: payload.summary ?? '',
      content: payload.content ?? '',
      tags: payload.tags ?? [],
      createdAt: payload.createdAt ?? now,
      views: 0,
    };
    posts.unshift(newPost);
  }
  saveStoragePosts(posts);
  return posts;
};

export const increaseView = async (slug: string): Promise<BlogPost[]> => {
  const posts = getStoragePosts();
  const item = posts.find((post) => post.slug === slug);
  if (item) {
    item.views += 1;
    saveStoragePosts(posts);
  }
  return posts;
};

export const deleteTag = async (tag: string): Promise<BlogPost[]> => {
  const posts = getStoragePosts().map((post) => ({
    ...post,
    tags: post.tags.filter((item) => item !== tag),
  }));
  saveStoragePosts(posts);
  return posts;
};
