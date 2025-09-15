<template>
  <div class="tudiliyong_a" v-if="tdlyztghAData.length">
    <div class="tudiliyong_a_top">
      <div class="tudiliyong_a_top_text">
        选址与土地利用总体规划关系一栏表-a
      </div>
    </div>
    <div class="table">
      <el-table
        :data="tableData"
        border
        height="340"
        style="width: 100%; margin-top: 10px;"
        row-key="id"
        default-expand-all
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      >
        <el-table-column
          prop="name"
          min-width="80px"
          align="center"
          label="类别"
        >
        </el-table-column>
        <el-table-column
          prop="areaHa"
          align="center"
          min-width="50px"
          :formatter="rounding2"
          label="面积(ha)"
        >
        </el-table-column>
        <el-table-column
          prop="areaMu"
          align="center"
          min-width="50px"
          :formatter="rounding"
          label="面积 （亩）"
        >
        </el-table-column>
        <el-table-column
          prop="ratio"
          align="center"
          min-width="40px"
          label="占比(%)"
        >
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
      tableDatas1: [
        {
          id: "公益林",
          name: "52.25",
          amount1: "234",
        },
        {
          id: "其中:重点公益林",
          name: "54.25",
          amount1: "234",
        },
        {
          id: "一般公益林",
          name: "250.1",
          amount1: "234",
        },
        {
          id: "商品林",
          name: "21.01",
          amount1: "234",
        },
        {
          id: "其中:重点商品林",
          name: "45.2",
          amount1: "234",
        },
        {
          id: "一般商品林",
          name: "56.2",
          amount1: "234",
        },
        {
          id: "合计",
          name: "56.2",
          amount1: "234",
        },
      ],
    };
  },
  methods: {
    rounding(row, colum) {
      return parseFloat(row[colum.property]).toFixed(2);
    },
    rounding1(row, colum) {
      return parseFloat(row[colum.property]).toFixed(1);
    },
    rounding2(row, colum) {
      return parseFloat(row[colum.property]).toFixed(3);
    },
    getresultdata() {
      console.log(this.tdlyztghAData, "---this.tdlyztghAData---");
      // this.tdlyztghAData.forEach((item,index) => {
      //   console.log(item,"kk的foreach");
      //   if(item.secondClass == )
      // })
      let newdata = {};
      
      let num = 0;
      this.tdlyztghAData.forEach((item, index) => {
        if (index < this.tdlyztghAData.length - 1) {
          num += Number(item.ratio);
        } else {
          item.ratio = Number((100 - num).toFixed(1));
        }
      });

      console.log(this.tdlyztghAData, 1234);
      this.tdlyztghAData.forEach((item, index) => {
        if (!newdata[item.firstClass]) {
          newdata[item.firstClass] = {
            name: item.firstClass,
            areaHa: item.areaHa,
            areaMu: item.areaMu,
            areaM2: item.areaM2,
            ratio: item.ratio,
            id: index + item.firstClass,
            children: [
              {
                name: item.secondClass,
                id: index,
                areaHa: item.areaHa,
                areaM2: item.areaM2,
                areaMu: item.areaMu,
                ratio: item.ratio,
              },
            ],
          };
        } else {
          newdata[item.firstClass].areaHa += item.areaHa;
          newdata[item.firstClass].areaMu += item.areaMu;
          newdata[item.firstClass].areaM2 += item.areaM2;
          newdata[item.firstClass].ratio += item.ratio;
          newdata[item.firstClass].children.push({
            name: item.secondClass,
            id: index,
            areaHa: item.areaHa,
            areaM2: item.areaM2,
            areaMu: item.areaMu,
            ratio: item.ratio,
          });
        }
      });
      console.log(newdata, "newdata");

    
      let dataarr = [];
      let sum = {
        id: "sum",
        areaMu: 0,
        areaHa: 0,
        ratio: 0,
        name: "总计",
      };
      for (const i in newdata) {
        console.log(newdata[i], "iiii");
        dataarr.push(newdata[i]);
        sum.areaMu += Number(newdata[i].areaMu.toFixed(2));
        sum.areaHa += Number(newdata[i].areaHa.toFixed(2));
        sum.ratio += Number(newdata[i].ratio.toFixed(0));
      }
      dataarr.push(sum);
      dataarr.forEach((item) => {
        console.log(item, "dataarr的item");
        if (item.name == "总计") {
          item.ratio = item.ratio.toFixed(0);
        } else {
          item.ratio = item.ratio.toFixed(1);
        }

        if (Number(item.ratio) > 100) {
          // 当占比超过100时，都设置为100
          item.ratio = 100;
        }
      });
      // console.log(...newdata,'newdata');
      this.tableData = dataarr;
      console.log(dataarr, "dataarrdataarrdataarr");
    },
  },
  computed: {
    ...mapState("Sjsx", ["tdlyztghAData"]),
  },
  watch: {},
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
  height: 270px !important;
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
::v-deep .el-table__expand-icon {
  color: #fff;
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

  border: 1px solid #466393cc;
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

::v-deep .el-table--scrollable-y .el-table__body-wrapper {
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
::v-deep .el-table th.el-table__cell > .cell {
  padding-left: 5px;
  padding-right: 5px;
}
.tudiliyong_a {
  margin-bottom: 35px;
  .tudiliyong_a_top {
    background: url("../../../../../assets/images/home/top.png");
    background-size: cover;
    margin-top: 10px;
    .tudiliyong_a_top_text {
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
