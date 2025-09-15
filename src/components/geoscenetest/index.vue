<!--
 * @Author: chenzhikun
 * @Date: 2022-05-25 09:31:42
 * @LastEditTime: 2022-10-31 17:02:12
 * @LastEditors: huangyongcong
 * @Description: 
 * @FilePath: \XMXZ_4526\src\components\windowPop\panoramaPop.vue
 * 
-->
<template>
  <div class="geoscenetest">
    <div class="treeBox">
      <el-tree
        :data="listData"
        ref="referenceTree"
        show-checkbox
        node-key="id"
        :props="defaultProps"
        lazy
        :load="loadNode"
        @node-click="handleNodeClick"
        @check-change="handleCheckChange"
        @check="handleCheck"
        :default-checked-keys="[]"
        :default-expanded-keys="[]"
      >
      </el-tree>
    </div>
    <div class="pagingBox">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-size="pageSize"
        layout="total,prev, pager, next"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>
<script>
import {
  getGeoScencAllmenu,
  getGeoSceneSecondMenu,
  getAllGeoSceneValue,
} from "@/api/geoScene";
import { addFreedoObj, deleteFreedoObj } from "./handleMap";
import { toShowwmts, hideWmts } from "./AirCityWMTS";
import { closeBigMap } from "@/utils/AriCityLayerManagement";
import { clearBoundaryLine } from "@/utils/defaultLoading.js";
export default {
  name: "geoscenetest", //组件名称
  data() {
    return {
      listData: [],
      polygonClassArr: [],
      markerClassArr: [],
      polylineClassArr: [],
      defaultProps: {
        children: "children",
        label: "label",
        isLeaf: "leaf",
      },
      pageSize: 15,
      total: 0,
      currentPage: 1,
      selectedId: [],
      selectedNodes: [],
      parentKeys: [],
      selectedCheckKeys: [],
      selectedWmtsId: null, // 当前选中的wmts服务ID
    };
  },
  mounted() {
    this.getMenu();
  },
  methods: {
    // 查询所有群组内容
    getMenu() {
      let treedata = [];
      let params = {
        // pageSize: this.pageSize,
        // total: this.total,
        // currentPage: this.currentPage,
        start: this.pageSize * (this.currentPage - 1) + 1,
        num: this.pageSize,
      };
      // getGeoScencAllmenu(params).then((res) => {
      //   console.log(res, "getGeoScencAllmenugetGeoScencAllmenu");
      //   let data = res?.results || [];
      //   this.total = res.total;
      //   const type = ["Feature Service", "Map Service"];
      //   data.forEach((item, index) => {
      //     if (type.includes(item.type)) {
      //       let treedata_children = {
      //         id: item.id,
      //         label: item.title,
      //         children: item.type == "Feature Service" ? [] : "",
      //         disabled: item.type == "Feature Service" ? true : false,
      //         level: 0,
      //         url: item.url,
      //         type: item.type,
      //       };
      //       treedata.push(treedata_children);
      //     }
      //   });
      //   this.listData = treedata;
      // });
    },
    // 查询二级目录清单
    // async getSecondMenu(name) {
    //   let data = [];
    //   let params = {
    //     name,
    //   };
    //   await getGeoSceneSecondMenu(params).then((res) => {
    //     if (res.layers && res.layers.length > 0) {
    //       data = res.layers;
    //     }
    //   });
    //   return data;
    // },
    // 查询JSON数据
    // async getGeosceneGeojson(params) {
    //   let data = [];
    //   await getAllGeoSceneValue(params).then((res) => {
    //     if (res.features) {
    //       data = res.features;
    //     }
    //   });
    //   return data;
    // },
    // 树点击
    handleNodeClick(data) {
      console.log(data, "handleNodeClick");
    },
    // 树选择内容改变
    async handleCheckChange(data, check, children) {
      // console.log(data, check, children, "handleCheckChange");
      if (check) {
        let dom = this.$refs.referenceTree;
        this.selectedId = dom.getCheckedKeys();
        // console.log(this.selectedId, "this.selectedId");
      }
      if (data.type && data.type == "Map Service") { // Map Service类型全部当作wmts服务处理
        let params = {
          name: data.label,
          url: data.url.replace("http://", "https://"),
        };
        // console.log(params, "paramsparamsaa");
        // wmts
        console.log(check, this.selectedWmtsId, data.id);
        if (check && data.level == 0) {
          // // 设置只能选中一个wmts服务
          // if (this.selectedWmtsId) {
          //   this.$nextTick(() => {
          //     let dom = this.$refs.referenceTree;
          //     dom.setChecked(this.selectedWmtsId, false);
          //   });
          // }
          // this.selectedWmtsId = data.id;
          // 添加wmts
          await toShowwmts(params);
        } else {
          // 隐藏wmts
          await hideWmts([params.name]);
          this.selectedWmtsId = null;
        }
      } else {
        //点、线、面
        let params = {
          name: data.parentName,
          num: data.number,
        };
        if (check && data.level == 1) {
          await addFreedoObj(params);
        } else {
          await deleteFreedoObj(params);
        }
      }
    },
    // 树选择内容
    handleCheck(data, check, children) {
      // console.log(data, check, children, "handleCheck");
      this.selectedNodes = check.checkedNode;
      this.parentKeys = check.halfCheckedKeys;
      this.selectedCheckKeys = check.checkedKeys;
    },
    // 懒加载树二级内容
    async loadNode(node, resolve) {
      // console.log(node, "nodenode");
      if (node.level == 1 && node.data.label) {
        let data = await this.getSecondMenu(node.data.label);
        const listObjectArr = [];
        data.forEach((item) => {
          listObjectArr.push({
            label: item.name,
            id: node.data.id + item.id,
            leaf: true,
            level: 1,
            number: item.id,
            parentName: node.data.label,
          });
        });
        resolve(listObjectArr);
      } else {
        resolve([]);
      }
      this.handleRestore();
    },
    // 分页-页码大小
    handleSizeChange(
      val // 每页条数
    ) {
      this.pageSize = val;
      this.getMenu();
    },
    // 分页-页码改变
    handleCurrentChange(
      val // 当前页码
    ) {
      this.currentPage = val;
      this.getMenu();
      // this.clearAll();
      this.handleRestore();
    },
    // 清空点、线、面和关闭大地图
    async clearAll() {
      await __g.marker.clear();
      // await __g.polyline.clear();
      await clearBoundaryLine(); // 清空所有线，然后增加边界线
      await __g.polygon.clear();
      await closeBigMap();
    },
    // 恢复选中框选中状态
    async handleRestore() {
      let dom = this.$refs.referenceTree;
      dom.setCheckedKeys(this.selectedCheckKeys, true);
    },
  },
  beforeDestroy() {},
};
</script>
<style lang="scss" scoped>
.geoscenetest {
  width: 100%;
  height: 310px;
  display: flex;
  flex-direction: column;
  .treeBox {
    width: 100%;
    height: 275px;
    overflow: auto;
    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: linear-gradient(
        180deg,
        rgba(131, 166, 166, 0.1),
        rgba(131, 166, 166, 0.8),
        rgba(131, 166, 166, 0.1)
      );
      border-radius: 10px;
    }

    &::-webkit-scrollbar-track-piece {
      background: transparent;
    }
  }
  .pagingBox {
    width: 100%;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
<style lang="scss">
.el-pagination__total {
  color: white;
}
.btn-prev {
  background-color: transparent !important;
  color: white !important;
}
.el-pager li {
  background-color: transparent !important;
  color: white;
}
.btn-next {
  background-color: transparent !important;
  color: white !important;
}
</style>
  