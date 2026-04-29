export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/blog',
		name: 'Blog',
		icon: 'BookOutlined',
		routes: [
			{
				path: '/blog',
				name: 'Trang chủ',
				component: './Blog',
			},
			{
				path: '/blog/about',
				name: 'Giới thiệu',
				component: './Blog/About',
			},
			{
				path: '/blog/detail/:slug',
				name: 'Chi tiết bài viết',
				component: './Blog/Detail',
				hideInMenu: true,
			},
			{
				path: '/blog/admin',
				name: 'Quản lý',
				routes: [
					{
						path: '/blog/admin/posts',
						name: 'Bài viết',
						component: './Blog/Admin/Posts',
					},
					{
						path: '/blog/admin/tags',
						name: 'Thẻ',
						component: './Blog/Admin/Tags',
					},
				],
			},
		],
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
