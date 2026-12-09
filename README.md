# @farfarfun-ui/table

基于 Vue 3 + Element Plus 的配置式表格组件与配套工具栏（`PureTable` + `PureTableBar`），支持列配置化渲染、内置分页、自适应高度、列显隐与拖拽排序、密度切换和全屏展示。

## 安装

```bash
pnpm add @farfarfun-ui/table element-plus
```

## 核心功能

- **`PureTable`**：
  - 通过 `columns` 数组声明式配置表格列，支持 `slot`、`headerSlot`、`cellRenderer`、`headerRenderer`、多级表头（`children`）与条件隐藏（`hide: boolean | () => boolean`）。
  - 内置 `ElPagination` 分页栏与 `ElLoading` 加载态配置（`pagination`、`loadingConfig`）。
  - 支持 `adaptive` / `adaptiveConfig` 自动计算表格高度随窗口自适应。
  - 通过 `getTableRef()` 暴露底层 `ElTable` 实例方法。
- **`PureTableBar`**：
  - 与 `PureTable` 配套的表头工具栏：刷新、树形展开/折叠、表格密度切换（宽松 / 默认 / 紧凑）、列显隐勾选、列拖拽排序（固定列自动禁止拖拽）与全屏切换。
  - 不强绑定 `vue-i18n`：支持默认中文文案、可选全局 `$t` 以及 `locale` / `formatLabel` prop 自定义。

## 使用方法

### 1. 全局注册或按需引入

```ts
// main.ts（全局注册 PureTable 与 PureTableBar）
import { createApp } from "vue";
import PureTable from "@farfarfun-ui/table";
import "@farfarfun-ui/table/dist/style.css";

const app = createApp(App);
app.use(PureTable);
```

```ts
// 或在组件中按需引入
import { PureTable, PureTableBar, type TableColumnList, type PaginationProps } from "@farfarfun-ui/table";
```

### 2. 搭配 `PureTableBar` 与 `PureTable`

```vue
<script setup lang="ts">
import { reactive, ref } from "vue";
import {
  PureTable,
  PureTableBar,
  type PaginationProps,
  type TableColumnList
} from "@farfarfun-ui/table";

const tableRef = ref();
const loading = ref(false);
const dataList = ref([
  { id: 1, name: "Alice", role: "Admin" },
  { id: 2, name: "Bob", role: "Editor" }
]);

const columns: TableColumnList = [
  { label: "ID", prop: "id", width: 80 },
  { label: "姓名", prop: "name" },
  { label: "角色", prop: "role" },
  { label: "操作", slot: "operation", fixed: "right", width: 140 }
];

const pagination = reactive<PaginationProps>({
  total: 2,
  pageSize: 15,
  currentPage: 1,
  background: true
});

function onRefresh() {
  // 重新拉取列表数据
}
</script>

<template>
  <PureTableBar title="用户列表" :columns="columns" @refresh="onRefresh">
    <template #buttons>
      <el-button type="primary">新增用户</el-button>
    </template>

    <template #default="{ size, dynamicColumns }">
      <PureTable
        ref="tableRef"
        row-key="id"
        adaptive
        :loading="loading"
        :size="size"
        :data="dataList"
        :columns="dynamicColumns"
        :pagination="pagination"
      >
        <template #operation="{ row }">
          <el-button link type="primary">编辑 {{ row.name }}</el-button>
        </template>
      </PureTable>
    </template>
  </PureTableBar>
</template>
```

### 3. `PureTableBar` 常用 Props & Events

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `title` | `string` | 左侧标题（也可用 `#title` 插槽覆盖） |
| `columns` | `TableColumns[]` | 参与列显隐与拖拽排序的列定义 |
| `tableRef` | `any` | 树形表格 ref，传入后显示「展开/折叠」按钮 |
| `locale` | `PureTableBarLocale` | 覆盖工具栏默认按钮文案 |
| `formatLabel` | `(label: string) => string` | 自定义列设置面板中列名的显示格式化 |
| `@refresh` | `() => void` | 点击刷新按钮触发 |
| `@fullscreen` | `(isFullscreen: boolean) => void` | 切换全屏时触发 |
| `@change` | `({ dynamicColumns, size, renderClass })` | 列顺序/显隐或表格密度变化时触发 |

## 开发与校验

```bash
pnpm run build      # vite build + vue-tsc 类型声明
pnpm run typecheck  # vue-tsc --noEmit
pnpm run test       # vitest run -c test/vitest.config.ts
```

## License

MIT（保留上游 `@pureadmin/table` MIT 许可声明，详见 [LICENSE](./LICENSE)）。
