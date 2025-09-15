<template>
  <div class="tudi" v-if="TDresulrData.length">
    <div class="tudi_top">
      <div class="tudi_top_text">土地利用变更调查</div>
    </div>
    <div class="table">
      <!-- <el-table :data="tableData" :span-method="objectSpanMethod" border height="400" style="width: 100%; margin-top: 20px;">
                <el-table-column prop="id" min-width="50px" align="center" label="中类"> </el-table-column>
                <el-table-column prop="name" align="center" min-width="40px" label="面积(ha)"> </el-table-column>
                <el-table-column prop="amount1" align="center" min-width="50px" label="面积 （亩）"> </el-table-column>
                <el-table-column prop="amount2" align="center" min-width="60px" label="小类"> </el-table-column>
                <el-table-column prop="amount3" align="center" min-width="50px" label="面积（ha）"> </el-table-column>
                <el-table-column prop="amount4" align="center" min-width="50px" label="面积（亩）"> </el-table-column>
            </el-table> -->
      <el-table
        :data="tableData"
        border
        height="340"
        style="width: 100%; margin-top: 10px;"
        row-key="id"
        default-expand-all
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        @row-click="rowClick"
      >
        <el-table-column
          prop="name"
          min-width="50px"
          align="center"
          label="类别"
        >
        </el-table-column>
        <el-table-column
          prop="ha"
          align="center"
          min-width="40px"
          :formatter="rounding2"
          label="面积(ha)"
        >
        </el-table-column>
        <el-table-column
          prop="mu"
          align="center"
          min-width="40px"
          :formatter="rounding"
          label="面积(亩)"
        >
        </el-table-column>
        <el-table-column
          prop="ration"
          align="center"
          min-width="30px"
          label="占比(%)"
        >
          <!-- <template slot-scope="scope" >
            <div>{{ scope.row.ration.toFixed(1) }}</div>
          </template> -->
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {
      tableData: [],

      tableData1: [
        {
          id: "耕地",
          name: "52.25",
          amount1: "234",
          amount2: "水田",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "耕地",
          name: "54.25",
          amount1: "234",
          amount2: "水浇地",
          amount3: 10,
          amount4: 100,
        },
        {
          id: "耕地",
          name: "250.1",
          amount1: "234",
          amount2: "旱地",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "园林",
          name: "21.01",
          amount1: "234",
          amount2: "园林",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "林地",
          name: "",
          amount1: "234",
          amount2: "有林地",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "林地",
          name: "",
          amount1: "234",
          amount2: "灌木林地",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "林地",
          name: "",
          amount1: "234",
          amount2: "其他林地",
          amount3: 10,
          amount4: 10,
        },
        {
          id: "牧草地",
          name: "",
          amount1: "234",
          amount2: "天然牧草地",
          amount3: 10,
          amount4: 10,
        },
      ],
    };
  },
  computed: {
    ...mapState("Sjsx", ["ResultData", "TDresulrData", "unit"]),
  },
  methods: {
    // 行的点击事件
    rowClick(row, event, column) {
      console.log(row, event, column, "行的点击事件");
    },
    rounding(row, colum) {
      return parseFloat(row[colum.property]).toFixed(2);
    },
    rounding1(row, colum) {
      return parseFloat(row[colum.property]).toFixed(1);
    },
    rounding2(row, colum) {
      return parseFloat(row[colum.property]).toFixed(3);
    },
    // objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    //   if (columnIndex === 0) {
    //     if (rowIndex === 0) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex === 3) {
    //       return {
    //         rowspan: 1,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 4) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 7) {
    //       return {
    //         rowspan: 2,
    //         colspan: 1,
    //       };
    //     } else {
    //       return {
    //         rowspan: 0,
    //         colspan: 0,
    //       };
    //     }
    //   }

    //   if (columnIndex === 1) {
    //     if (rowIndex === 0) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex === 3) {
    //       return {
    //         rowspan: 1,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 4) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 7) {
    //       return {
    //         rowspan: 1,
    //         colspan: 1,
    //       };
    //     } else {
    //       return {
    //         rowspan: 0,
    //         colspan: 0,
    //       };
    //     }
    //   }

    //   if (columnIndex === 2) {
    //     if (rowIndex === 0) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex === 3) {
    //       return {
    //         rowspan: 1,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 4) {
    //       return {
    //         rowspan: 3,
    //         colspan: 1,
    //       };
    //     } else if (rowIndex == 7) {
    //       return {
    //         rowspan: 1,
    //         colspan: 1,
    //       };
    //     } else {
    //       return {
    //         rowspan: 0,
    //         colspan: 0,
    //       };
    //     }
    //   }
    // },
    // 整理数据
    getresultdata() {
      console.log(this.TDresulrData, "this.TDresulrData");

      let num = 0;
      this.TDresulrData.forEach((item, index) => {
        if (index < this.TDresulrData.length - 1) {
          num += Number(item.ration);
        } else {
          item.ration = Number((100 - num).toFixed(1));
        }
      });

      let newdata = {};
      this.TDresulrData.forEach((item, index) => {
        if (!newdata[item.category]) {
          newdata[item.category] = {
            name: item.category,
            ha: item.ha,
            mu: item.mu,
            m2: item.m2,
            ration: item.ration,
            id: index + item.category,
            children: [
              {
                name: item.subCategory,
                id: index,
                ha: item.ha,
                m2: item.m2,
                mu: item.mu,
                ration: item.ration,
              },
            ],
          };
        } else {
          newdata[item.category].ha += item.ha;
          newdata[item.category].mu += item.mu;
          newdata[item.category].m2 += item.m2;
          newdata[item.category].ration += item.ration;
          newdata[item.category].children.push({
            name: item.subCategory,
            id: index,
            ha: item.ha,
            m2: item.m2,
            mu: item.mu,
            ration: item.ration,
          });
        }
      });
      console.log(newdata, "newdata");
      let dataarr = [];
      let sum = {
        id: "sum",
        mu: 0,
        ha: 0,
        ration: 0,
        name: "总计",
      };
      for (const i in newdata) {
        console.log(newdata[i], "iiii");
        // 整理数据格式
        dataarr.push(newdata[i]);
        // 计算总计
        sum.mu += Number(newdata[i].mu.toFixed(2));
        sum.ha += Number(newdata[i].ha.toFixed(3));
        sum.ration += Number(newdata[i].ration);
      }
      dataarr.push(sum);

      // console.log(...newdata,'newdata');
      dataarr.forEach((item) => {
        console.log(item, "dataarr的值");
        if (item.name == "总计") {
          item.ration = item.ration.toFixed(0);
        } else {
          item.ration = item.ration.toFixed(1);
        }
        // console.log(Number(item.ration),"占比超过100");
        if (Number(item.ration) > 100) {
          // 当占比超过100时，都设置为100
          item.ration = 100;
        }
      });
      this.tableData = dataarr;
      console.log(dataarr, "dataarr,tableData最终的值");
    },
  },
  mounted() {
    this.getresultdata();
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table,
::v-deep .el-table__expanded-cell {
  background-color: rgba(14, 85, 238, 0.109) !important;
  border: 1px solid #466393cc;
}
::v-deep .el-table__body-wrapper {
  height: 290px !important;
}
// 滚动条的宽度
::v-deep .el-table__body-wrapper::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
// 滚动条的滑块
::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background: linear-gradient(
    180deg,
    rgba(131, 166, 166, 0.1),
    rgba(131, 166, 166, 0.8),
    rgba(131, 166, 166, 0.1)
  );
}
// 滚动条里面的轨道(即背景颜色)
::v-deep .el-table__body-wrapper::-webkit-scrollbar-track {
  // background-color: #5b739b2b;
  background-color: rgba(41, 71, 89, 0.4);
}

::v-deep .el-table__expand-icon {
  color: #fff;
}
::v-deep .el-table__header th,
::v-deep .el-table__header tr {
  // background-color: #17B3A3;
  color: #fff;
}
::v-deep .el-table th,
::v-deep .el-table tr,
::v-deep .el-table td {
  background-color: rgba(251, 251, 251, 0.109) !important;

  border: 0px solid #466393cc;
}
/* 去掉中间数据的分割线 */
::v-deep .el-table__row > td {
  // border: 1px solid #466393cc;
}
/* 去掉上面的线 */
::v-deep .el-table th.is-leaf {
  // border: 1px solid #466393cc;
}
/* 去掉最下面的那一条线 */
::v-deep .el-table::before {
  height: 0px;
}
::v-deep .el-table__body tr {
  background-color: transparent !important;

  border: 1px solid #134087;
}
// .el-table__body tr:hover > td {
//     background-color: transparent !important;

//     border: 0px solid #134087;
// }
::v-deep .el-table td.el-table__cell,
::v-deep .el-table th.el-table__cell.is-leaf {
  border-bottom: 1px solid #466393cc;
  border-left: 1px solid #466393cc;
  font-size: 18px;
}
::v-deep .el-table--border th.el-table__cell.gutter:last-of-type {
  border-bottom: 1px solid #466393cc;
}
::v-deep .el-table--border .el-table__cell,
::v-deep
  .el-table__body-wrapper
  .el-table--border.is-scrolling-left
  ~ .el-table__fixed {
  border-right: 0px solid #ebeef5;
  color: #fff;
}
::v-deep .el-table--border::after,
::v-deep .el-table--group::after,
::v-deep .el-table::before {
  content: "";
  position: absolute;
  background-color: #466393cc;
  z-index: 1;
}
::v-deep .el-table th.el-table__cell > .cell {
  padding-left: 5px;
  padding-right: 5px;
}
.tudi {
  margin-bottom: 35px;
  .tudi_top {
    background: url("../../../../../assets/images/home/top.png");
    background-size: cover;

    .tudi_top_text {
      padding-left: 16px;
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 20px;
      line-height: 24px;
      /* identical to box height */
      color: #ffffff;
    }
  }
}
</style>
