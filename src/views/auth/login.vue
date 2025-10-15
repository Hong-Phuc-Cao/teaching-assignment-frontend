<template>
    <div class="login-container">
        <img src="/favicon.png" alt="">
        <h1>Hệ thống quản lý phân công THPT</h1>
        <div class="login-form">
            
            <h2>Đăng nhập</h2>
            <input v-model="MaGV" type="text" placeholder="Mã giáo viên">
            <input v-model="MatKhau" type="password" placeholder="Mật khẩu" @keyup.enter="xu_ly_dang_nhap">
            <button class="login-form__button login-form__button--primary" @click="xu_ly_dang_nhap">
                Đăng nhập
            </button>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import Swal from 'sweetalert2'
import {API_BASE_URL} from '../../config'

export default {
    name: 'Login',

    data(){
        return {
            MaGV: '',
            MatKhau: '',
        }
    },

    methods: {
        async xu_ly_dang_nhap(){
            const thongTinDangNhap = {
                MaGV: this.MaGV,
                MatKhau: this.MatKhau
            }
            try{
                const response = await axios.post(`${API_BASE_URL}/dang-nhap/kiem-tra-dang-nhap`, 
                thongTinDangNhap,{
                    withCredentials: true
                })

                if(response.data.success){
                    const [toBoMon, phanQuyen] = await Promise.all([
                        await axios.get(`${API_BASE_URL}/dang-nhap/lay-bo-mon?MaGV=${this.MaGV}`,
                            {
                                withCredentials: true
                            }
                        ),
                        await axios.get(`${API_BASE_URL}/co-quyen/danh-sach-co-quyen-mot-giao-vien?MaGV=${this.MaGV}`,
                            {
                                withCredentials: true,
                                credentials: 'include'
                            }
                        )
                    ])
                    const boMon = toBoMon.data.data[0].MaBM
                    const danhSachPhanQuyen = phanQuyen.data.data
                    console.log('Danh sách quyền GV:', danhSachPhanQuyen)
                    console.log('API lấy bộ môn:', boMon);
                    this.$router.push('/giao-vien-bo-mon/thong-tin-ca-nhan')
                }
            }catch(error){
                if(error.response){
                    switch (error.response.status){
                        case 401: 
                            console.error(error);
                            Swal.fire("Lỗi!", "Sai mật khẩu");
                            break
                        case 404:
                            console.error(error);
                            Swal.fire("Lỗi!", "Tài khoản không tồn tại");
                            break
                        case 500:
                            console.error(error);
                            Swal.fire("Lỗi!", "Có lỗi từ phía server");
                            break
                        default: 
                            console.error(error);
                            Swal.fire("Lỗi!", "Có lỗi xảy ra");  
                    }
                }else{
                    Swal.fire("Lỗi!", "Không thể kết nối đến server")
                    console.log(error);
                } 

            }
        },

        // dieu_huong(maQuyen){
        //     switch(maQuyen){
        //         case 'ADMIN':
        //             this.$router.push('/admin')
        //             break
        //         case 'HIEU_TRUONG':
        //             this.$router.push('/hieu-truong')
        //             break      
        //         case 'PHO_HIEU_TRUONG':
        //             this.$router.push('/hieu-pho')
        //             break
        //         case 'TO_TRUONG':
        //             this.$router.push('/to-truong')
        //             break
        //         case 'GIAO_VIEN':
        //             this.$router.push('/giao-vien-bo-mon')
        //             break
        //     }
        // },
    },
}
</script>

<style scoped>
    img{
        height: 100px;
    }

    .login-container{
        
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background-color: aliceblue;
    }
    h1{
        text-align: center;
        margin-bottom: 10px;
        color: blue;
        margin-bottom: 30px;
        font-size: 27px;
    }

    h2{
        text-align: center;
        margin-bottom: 10px;
        font-size: 20px;
        color: blue
    }

    .login-form {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background-color: #fff;
        padding: 20px 40px;
        border-radius: 8px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 400px;
    }    
    
    .login-form input {
        width: 100%;
        padding: 12px;
        margin: 3px 0;
        border: 1px solid #dcdfe6;
        border-radius: 4px;
        font-size: 16px;
        box-sizing: border-box;
    }

    .login-form__button {
        width: 100%;
        padding: 8px;
        background-color: #409eff; /* Màu xanh dương */
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        cursor: pointer;
        box-sizing: border-box;
        margin: 3px;
    }

    .login-form__button:hover {
        background-color: #66b1ff; /* Hiệu ứng hover */
    }

    /* Link "Quên mật khẩu" */
    .login-form__link {
        display: inline-block;
        margin-top: 12px;
        text-align: center;
        font-size: 14px;
        color: #409eff;
        text-decoration: none;
        border: none;
    }

    .login-form__link:hover {
        text-decoration: underline;
    }
</style>

