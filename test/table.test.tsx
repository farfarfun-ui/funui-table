import { mount } from "@vue/test-utils";
import { describe, expect, it, test, vi } from "vitest";
import { nextTick, type VNode, reactive, ref } from "vue";
import { PureTable, PureTableBar, type PaginationProps } from "../src";

const _mount = (render: () => VNode) => {
  return mount(render, {
    attachTo: document.body
  });
};

describe("PureTable", () => {
  const columns = [
    {
      label: "Department Name",
      prop: "name"
    }
  ];
  const dataList = [{ name: "Tom" }];

  it("should work with import on demand", () => {
    _mount(() => <PureTable />);
  });

  test("table `append` slot", async () => {
    const wrapper = _mount(() => (
      <PureTable columns={columns} data={[]}>
        {{
          append: () => <p class="append">Append</p>
        }}
      </PureTable>
    ));
    await nextTick();
    expect(wrapper.find(".append").text()).toEqual("Append");
    wrapper.unmount();
  });

  test("table `empty` slot", async () => {
    const wrapper = _mount(() => (
      <PureTable columns={columns} data={[]}>
        {{
          empty: () => <div class="empty">Empty</div>
        }}
      </PureTable>
    ));
    await nextTick();
    expect(wrapper.find(".empty").exists()).toEqual(true);
    wrapper.unmount();
  });

  test("table `loading` prop", async () => {
    const loading = ref(true);
    const wrapper = _mount(() => <PureTable loading={loading.value} />);

    await nextTick();

    const maskWrapper = wrapper.find(".el-loading-mask");
    expect(maskWrapper.exists()).toBeTruthy();

    vi.useFakeTimers();
    loading.value = false;
    await nextTick();

    vi.runAllTimers();
    vi.useRealTimers();
    await nextTick();
    expect(wrapper.find(".el-loading-mask").exists()).toBeFalsy();
    wrapper.unmount();
  });

  test("table `pagination` prop", async () => {
    const pagination = reactive<PaginationProps>({
      pageSize: 10,
      currentPage: 1,
      background: true,
      class: "testClassName",
      total: 1
    });
    const wrapper = _mount(() => (
      <PureTable columns={columns} data={dataList} pagination={pagination} />
    ));
    await nextTick();
    expect(wrapper.find(".testClassName").exists()).toEqual(true);
    wrapper.unmount();
  });

  test("table `getTableRef` methods", async () => {
    const tableRef = ref();
    const wrapper = _mount(() => (
      <PureTable ref={tableRef} columns={columns} data={dataList} />
    ));
    await nextTick();
    expect(tableRef.value.getTableRef()).toBeDefined();
    wrapper.unmount();
  });

  test("PureTableBar renders title, emits refresh and fullscreen without vue-i18n", async () => {
    const onRefresh = vi.fn();
    const onFullscreen = vi.fn();
    const wrapper = _mount(() => (
      <PureTableBar
        title="Users"
        columns={columns}
        onRefresh={onRefresh}
        onFullscreen={onFullscreen}
      />
    ));
    await nextTick();
    expect(wrapper.find(".funui-table-bar__title").text()).toBe("Users");
    const refreshBtn = wrapper.find('button[aria-label="刷新"]');
    await refreshBtn.trigger("click");
    expect(onRefresh).toHaveBeenCalledTimes(1);
    const fsBtn = wrapper.find('button[aria-label="全屏"]');
    await fsBtn.trigger("click");
    expect(onFullscreen).toHaveBeenCalledWith(true);
    wrapper.unmount();
  });
});
