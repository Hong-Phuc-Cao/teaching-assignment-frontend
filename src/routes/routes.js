// import { createRouter, createWebHistory } from 'vue-router';
// import Login from '../views/auth/login.vue';
// import GiaoVienBoMon from '../layouts/giao-vien-bo-mon.layout.vue';
// import HieuTruong from '../layouts/hieu-truong.layout.vue';
// import HieuPho from '../layouts/hieu-pho.layout.vue';
// import ToTruong from '../layouts/to-truong.layout.vue';
// import Admin from '../layouts/admin.layout.vue';
// import ChonVaiTro from '../views/giao-vien-bo-mon/chon-vai-tro.vue';
// import axios from 'axios';
// import {API_BASE_URL} from '../config'

// const routes = [
//     {
//         path: '/login',
//         name: 'login',
//         component: Login,
//         meta: { requiresAuth: false },
//     },
//     {
//         path: '/giao-vien-bo-mon',
//         name: 'giao-vien-bo-mon',
//         component: GiaoVienBoMon,
//         meta: { requiresAuth: true, requiresRole: ['GIAO_VIEN'] },
//         children: [
//             {
//                 path: 'thong-tin-ca-nhan',
//                 name: 'thong-tin-ca-nhan',
//                 component: () => import('../views/giao-vien-bo-mon/thong-tin-ca-nhan.vue'),
//             },
//             {
//                 path: 'sua-mat-khau',
//                 component: () => import('../views/giao-vien-bo-mon/sua-mat-khau.vue'),
//             },
//             {
//                 path: 'xem-phan-cong',
//                 name: 'xem-phan-cong',
//                 component: () => import('../views/giao-vien-bo-mon/xem-phan-cong.vue'),
//             },
//             {
//                 path: 'chon-vai-tro',
//                 name: 'chon-vai-tro',
//                 component: ChonVaiTro,
//             },
//         ],
//     },
//     {
//         path: '/hieu-truong',
//         name: 'hieu-truong',
//         component: HieuTruong,
//         meta: { requiresAuth: true, requiresRole: ['HIEU_TRUONG'] },
//         children: [
//             {
//                 path: 'xem-phan-cong-chuyen-mon',
//                 component: () => import('../views/hieu-truong/xem-phan-cong-chuyen-mon.vue'),
//             },
//             {
//                 path: 'xem-thong-ke',
//                 component: () => import('../views/hieu-truong/xem-thong-ke.vue'),
//             },
//         ],
//     },
//     {
//         path: '/hieu-pho',
//         name: 'hieu-pho',
//         component: HieuPho,
//         meta: { requiresAuth: true, requiresRole: ['HIEU_PHO'] },
//         children: [
//             {
//                 path: 'kiem-nhiem',
//                 component: () => import('../views/hieu-pho/kiem-nhiem.vue'),
//             },
//             {
//                 path: 'giu-chuc-vu',
//                 component: () => import('../views/hieu-pho/giu-chuc-vu.vue'),
//             },
//             {
//                 path: 'chuong-trinh',
//                 component: () => import('../views/hieu-pho/chuong-trinh.vue'),
//             },
//             {
//                 path: 'phan-cong-hieu-pho',
//                 component: () => import('../views/hieu-pho/phan-cong-hieu-pho.vue'),
//             },
//         ],
//     },
//     {
//         path: '/to-truong',
//         name: 'to-truong',
//         component: ToTruong,
//         meta: { requiresAuth: true, requiresRole: ['TO_TRUONG'] },
//         children: [
//             {
//                 path: 'phan-cong-chuyen-mon',
//                 component: () => import('../views/to-truong/phan-cong-chuyen-mon.vue'),
//             },
//         ],
//     },
//     {
//         path: '/admin',
//         name: 'admin',
//         component: Admin,
//         meta: { requiresAuth: true, requiresRole: ['ADMIN'] },
//         children: [
//             {
//                 path: 'giao-vien',
//                 name: 'giao-vien',
//                 component: () => import('../views/admin/giao-vien.vue'),
//             },
//             {
//                 path: 'tai-khoan',
//                 name: 'tai-khoan',
//                 component: () => import('../views/admin/tai-khoan.vue'),
//             },
//             {
//                 path: 'chuc-vu',
//                 name: 'chuc-vu',
//                 component: () => import('../views/admin/chuc-vu.vue'),
//             },
//             {
//                 path: 'nhiem-vu',
//                 name: 'nhiem-vu',
//                 component: () => import('../views/admin/nhiem-vu.vue'),
//             },
//             {
//                 path: 'mon-hoc',
//                 name: 'mon-hoc',
//                 component: () => import('../views/admin/mon-hoc.vue'),
//             },
//             {
//                 path: 'nhom-mon-hoc',
//                 component: () => import('../views/admin/nhom-mon-hoc.vue'),
//             },
//             {
//                 path: 'lop',
//                 component: () => import('../views/admin/lop.vue'),
//             },
//             {
//                 path: 'nam-hoc',
//                 name: 'nam-hoc',
//                 component: () => import('../views/admin/nam-hoc.vue'),
//             },
//             {
//                 path: 'hoc-ky',
//                 name: 'hoc-ky',
//                 component: () => import('../views/admin/hoc-ky.vue'),
//             },
//             {
//                 path: 'to-bo-mon',
//                 name: 'to-bo-mon',
//                 component: () => import('../views/admin/to-bo-mon.vue'),
//             },
//             {
//                 path: 'quyen',
//                 component: () => import('../views/admin/quyen.vue'),
//             },
//         ],
//     },
// ];

// const router = createRouter({
//     history: createWebHistory(import.meta.env.BASE_URL),
//     routes,
// });

// const kiemTraXacThuc = async (to, from, next) => {
//     try {
//         const response = await axios.get(`${API_BASE_URL}/dang-nhap/kiem-tra-xac-thuc`, {
//             withCredentials: true,
//         });
        
//         if (response.data.success) {
//             return response.data.user;
//         } else {
//             next('/login');
//             return null;
//         }
//     } catch (error) {
//         console.error('Lỗi kiểm tra đăng nhập:', error);
//         next('/login');
//         return null;
//     }
// };

// const kiemTraQuyen = (nguoiDung, danhSachQuyenYeuCau) => {
//     if (!nguoiDung || !nguoiDung.danhSachCoQuyenCuaGV) return false;
    
//     const quyenTruyCap = {
//         GIAO_VIEN: false,
//         ADMIN: false,
//         HIEU_TRUONG: false,
//         HIEU_PHO: false,
//         TO_TRUONG: false,
//     };

//     // Lặp qua danhSachCoQuyenCuaGV để gán quyền truy cập
//     for (const item of nguoiDung.danhSachCoQuyenCuaGV) {
//         if (item.MaQuyen in quyenTruyCap) {
//             quyenTruyCap[item.MaQuyen] = true;
//         }
//     }

//     // Kiểm tra quyền yêu cầu
//     return danhSachQuyenYeuCau.some(quyen => quyenTruyCap[quyen]);
// };

// router.beforeEach(async (to, from, next) => {
//     if (to.meta.requiresAuth) {
//         const nguoiDung = await kiemTraXacThuc(to, from, next);
//         if (!nguoiDung) return;
//         console.log('Ngoài if',nguoiDung);
//         if (to.meta.requiresRole) {
//             console.log('Trong if',nguoiDung);
//             const danhSachQuyen = nguoiDung.danhSachCoQuyenCuaGV.map(item => item.MaQuyen);
            
//             const chiCoQuyenGiaoVien = danhSachQuyen.includes('GIAO_VIEN') && 
//                 !danhSachQuyen.some(quyen => ['ADMIN', 'HIEU_TRUONG', 'HIEU_PHO', 'TO_TRUONG'].includes(quyen));

//             // Nếu chỉ có quyền GIAO_VIEN và cố truy cập các route không cho phép
//             if (chiCoQuyenGiaoVien && ['admin', 'hieu-truong', 'hieu-pho', 'to-truong'].includes(to.name)) {
//                 next('/giao-vien-bo-mon/thong-tin-ca-nhan');
//                 return;
//             }

//             const coQuyen = kiemTraQuyen(nguoiDung, to.meta.requiresRole);
//             if (coQuyen) {
//                 next();
//             } else {
//                 next('/giao-vien-bo-mon/thong-tin-ca-nhan');
//             }
//         } else {
//             next();
//         }
//     } else {
//         next();
//     }
// });

// export default router;

import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/auth/login.vue';
import GiaoVienBoMon from '../layouts/giao-vien-bo-mon.layout.vue';
import HieuTruong from '../layouts/hieu-truong.layout.vue';
import HieuPho from '../layouts/hieu-pho.layout.vue';
import ToTruong from '../layouts/to-truong.layout.vue';
import Admin from '../layouts/admin.layout.vue';
import ChonVaiTro from '../views/giao-vien-bo-mon/chon-vai-tro.vue';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { requiresAuth: false },
  },
  {
    path: '/giao-vien-bo-mon',
    name: 'giao-vien-bo-mon',
    component: GiaoVienBoMon,
    meta: { requiresAuth: true, requiresRole: ['GIAO_VIEN'] },
    children: [
      {
        path: 'thong-tin-ca-nhan',
        name: 'thong-tin-ca-nhan',
        component: () => import('../views/giao-vien-bo-mon/thong-tin-ca-nhan.vue'),
      },
      {
        path: 'sua-mat-khau',
        component: () => import('../views/giao-vien-bo-mon/sua-mat-khau.vue'),
      },
      {
        path: 'xem-phan-cong',
        name: 'xem-phan-cong',
        component: () => import('../views/giao-vien-bo-mon/xem-phan-cong.vue'),
      },
      {
        path: 'chon-vai-tro',
        name: 'chon-vai-tro',
        component: ChonVaiTro,
      },
    ],
  },
  {
    path: '/hieu-truong',
    name: 'hieu-truong',
    component: HieuTruong,
    meta: { requiresAuth: true, requiresRole: ['HIEU_TRUONG'] },
    children: [
      {
        path: 'xem-phan-cong-chuyen-mon',
        component: () => import('../views/hieu-truong/xem-phan-cong-chuyen-mon.vue'),
      },
      {
        path: 'xem-thong-ke',
        component: () => import('../views/hieu-truong/xem-thong-ke.vue'),
      },
    ],
  },
  {
    path: '/hieu-pho',
    name: 'hieu-pho',
    component: HieuPho,
    meta: { requiresAuth: true, requiresRole: ['HIEU_PHO'] },
    children: [
      {
        path: 'kiem-nhiem',
        component: () => import('../views/hieu-pho/kiem-nhiem.vue'),
      },
      {
        path: 'giu-chuc-vu',
        component: () => import('../views/hieu-pho/giu-chuc-vu.vue'),
      },
      {
        path: 'chuong-trinh',
        component: () => import('../views/hieu-pho/chuong-trinh.vue'),
      },
      {
        path: 'phan-cong-hieu-pho',
        component: () => import('../views/hieu-pho/phan-cong-hieu-pho.vue'),
      },
    ],
  },
  {
    path: '/to-truong',
    name: 'to-truong',
    component: ToTruong,
    meta: { requiresAuth: true, requiresRole: ['TO_TRUONG'] },
    children: [
      {
        path: 'phan-cong-chuyen-mon',
        component: () => import('../views/to-truong/phan-cong-chuyen-mon.vue'),
      },
    ],
  },
  {
    path: '/admin',
    name: 'admin',
    component: Admin,
    meta: { requiresAuth: true, requiresRole: ['ADMIN'] },
    children: [
      {
        path: 'giao-vien',
        name: 'giao-vien',
        component: () => import('../views/admin/giao-vien.vue'),
      },
      {
        path: 'tai-khoan',
        name: 'tai-khoan',
        component: () => import('../views/admin/tai-khoan.vue'),
      },
      {
        path: 'chuc-vu',
        name: 'chuc-vu',
        component: () => import('../views/admin/chuc-vu.vue'),
      },
      {
        path: 'nhiem-vu',
        name: 'nhiem-vu',
        component: () => import('../views/admin/nhiem-vu.vue'),
      },
      {
        path: 'mon-hoc',
        name: 'mon-hoc',
        component: () => import('../views/admin/mon-hoc.vue'),
      },
      {
        path: 'nhom-mon-hoc',
        component: () => import('../views/admin/nhom-mon-hoc.vue'),
      },
      {
        path: 'lop',
        component: () => import('../views/admin/lop.vue'),
      },
      {
        path: 'nam-hoc',
        name: 'nam-hoc',
        component: () => import('../views/admin/nam-hoc.vue'),
      },
      {
        path: 'hoc-ky',
        name: 'hoc-ky',
        component: () => import('../views/admin/hoc-ky.vue'),
      },
      {
        path: 'to-bo-mon',
        name: 'to-bo-mon',
        component: () => import('../views/admin/to-bo-mon.vue'),
      },
      {
        path: 'quyen',
        component: () => import('../views/admin/quyen.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

const kiemTraXacThuc = async (to, from, next) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/kiem-tra-xac-thuc`, {
      withCredentials: true,
    });
    if (response.data.success) {
      return response.data.user;
    } else {
      next('/login');
      return null;
    }
  } catch (error) {
    console.error('Lỗi kiểm tra đăng nhập:', error);
    next('/login');
    return null;
  }
};

const kiemTraQuyen = (nguoiDung, danhSachQuyenYeuCau) => {
  if (!nguoiDung || !Array.isArray(nguoiDung.danhSachCoQuyenCuaGV)) return false;

  const quyenTruyCap = {
    GIAO_VIEN: false,
    ADMIN: false,
    HIEU_TRUONG: false,
    HIEU_PHO: false,
    TO_TRUONG: false,
  };

  for (const item of nguoiDung.danhSachCoQuyenCuaGV) {
    if (item.MaQuyen in quyenTruyCap) {
      quyenTruyCap[item.MaQuyen] = true;
    } else {
      console.warn(`Quyền không hợp lệ: ${item.MaQuyen}`);
    }
  }

  return danhSachQuyenYeuCau.some(quyen => quyenTruyCap[quyen]);
};

router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) {
    const nguoiDung = await kiemTraXacThuc(to, from, next);
    if (!nguoiDung) return;
    if (to.meta.requiresRole) {
      const danhSachQuyen = Array.isArray(nguoiDung.danhSachCoQuyenCuaGV) 
        ? nguoiDung.danhSachCoQuyenCuaGV.map(item => item.MaQuyen) 
        : [];
      const chiCoQuyenGiaoVien = danhSachQuyen.includes('GIAO_VIEN') && 
        !danhSachQuyen.some(quyen => ['ADMIN', 'HIEU_TRUONG', 'HIEU_PHO', 'TO_TRUONG'].includes(quyen));
      if (chiCoQuyenGiaoVien && ['admin', 'hieu-truong', 'hieu-pho', 'to-truong'].includes(to.name)) {
        next('/giao-vien-bo-mon/chon-vai-tro');
        return;
      }
      const coQuyen = kiemTraQuyen(nguoiDung, to.meta.requiresRole);
      if (coQuyen) {
        next();
      } else {
        next('/giao-vien-bo-mon/chon-vai-tro');
      }
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;