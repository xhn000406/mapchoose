<!--
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-10-24 10:28:04
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-24 15:51:25
-->
<template>
  <div class="photo">
    <transition
      name="custom-classes-transition"
      enter-active-class="animate__animated   animate__fadeInRight"
      leave-active-class="animate__animated  animate__fadeOutRight"
    >
      <div class="photo_content">
        <div class="closeBtn" @click="close"></div>
        <div class="viewContainer" ref="psvdbg"></div>
        <div class="textSpan">
          <div>{{ photoUrl.name }}</div>
          <div style="margin-left: 50px">{{ photoUrl.date }}</div>
        </div>
      </div>
    </transition>
  </div>
</template>
<script>
import { mapActions, mapState } from "vuex";
export default {
    name: 'photo',
    data() {
        return {
            
        }
    },
    computed: {
        ...mapState("PanoramaPhoto", {
            photoUrl: "content",
        }),
    },
    methods: {
        ...mapActions({
            SetDialogVisible: "PanoramaPhoto/SetDialogVisible",
        }),
        close() {
            this.SetDialogVisible(false);
        },
        init() {
            let str = this.photoUrl.url.replace(/\\/g, "/").replace(".JPG", "").replace(".jpg", "");
            let url = "";
            if (str) {
                let path = process.env.NODE_ENV === "development" ? "/nginxPanorama" : HostConfig.PanoramaUrl
                url = path + str + ".jpg"; // 本地开发使用了跨域代理
                console.log(url, '全景图拼接后的地址');
            }
            var PSV = new PhotoSphereViewer.Viewer({
                adapter: PhotoSphereViewer.CubemapTilesAdapter,
                panorama: url, // 图片路径
                container: this.$refs.psvdbg, // 容器 // time_anim: true, //自动播放
                navbar: [
                    "fullscreen",
                    "autorotate",
                    "zoomOut",
                    "zoomRange",
                    "zoomIn",
                    "moveLeft",
                    "caption",
                ], // 下方导航栏
            });
        }
    },
    mounted(){
        this.init();
        console.log(this.content, '全景图内容');
    }
}
</script>
<style scoped lang='scss'>
.photo {
  z-index: 100;
  position: absolute;
  left: 40%;
  top: 50%;
  transform: translate(-40%, -50%);
  &_content {
    width: 1065px;
    height: 587.5px;
    // background-image: url("~@/assets/images/photoDialog/pop_bg@2x.png");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    position: relative;
    // @include Padding(90, 20, 20, 20);
    .closeBtn {
      position: absolute;
      top: 0;
      right: 0;
      width: 30px;
      height: 30px;
      background-image: url("~@/assets/images/photoDialog/pop_close@2x.png");
      background-size: 100% 100%;
      background-repeat: no-repeat;
      cursor: pointer;
      z-index: 10;
    }
    .textSpan {
      position: absolute;
      right: 40px;
      bottom: 60px;
      z-index: 10;
      display: flex;
      color: #fff;
      font-size: 22px;
    }
    .viewContainer {
      width: 100%;
      height: 100%;
    }
  }
}
</style>