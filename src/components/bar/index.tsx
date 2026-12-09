import Sortable from "sortablejs";
import {
  ElButton,
  ElCheckbox,
  ElCheckboxGroup,
  ElDropdown,
  ElDropdownItem,
  ElDropdownMenu,
  ElPopover,
  ElScrollbar,
  ElSpace
} from "element-plus";
import {
  computed,
  defineComponent,
  getCurrentInstance,
  nextTick,
  type PropType,
  ref,
  unref,
  watch
} from "vue";
import {
  cloneDeep,
  delay,
  getKeyList,
  isBoolean,
  isFunction
} from "@farfarfun-ui/utils";
import type { TableColumns } from "../../types";
import type { PureTableBarLocale } from "./types";
import "./style.css";

const DEFAULT_LOCALE: Required<PureTableBarLocale> = {
  title: "列表",
  loose: "宽松",
  default: "默认",
  compact: "紧凑",
  columnSettings: "列设置",
  columnDisplay: "列展示",
  reset: "重置",
  refresh: "刷新",
  density: "密度",
  fold: "折叠",
  unfold: "展开",
  fullscreen: "全屏",
  exitFullscreen: "退出全屏"
};

const DragIcon = (attrs: { class?: any; onMouseenter?: any }) => (
  <svg
    {...attrs}
    width="16"
    height="16"
    fill="currentColor"
    viewBox="64 64 896 896"
  >
    <path d="M300 276.5a56 56 0 1 0 56-97 56 56 0 0 0-56 97m0 284a56 56 0 1 0 56-97 56 56 0 0 0-56 97M640 228a56 56 0 1 0 112 0 56 56 0 0 0-112 0m0 284a56 56 0 1 0 112 0 56 56 0 0 0-112 0M300 844.5a56 56 0 1 0 56-97 56 56 0 0 0-56 97M640 796a56 56 0 1 0 112 0 56 56 0 0 0-112 0" />
  </svg>
);

const ExpandIcon = (attrs: { style?: any }) => (
  <svg {...attrs} width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M22 4V2H2v2h9v14.17l-5.5-5.5-1.42 1.41L12 22l7.92-7.92-1.42-1.41-5.5 5.5V4z"
    />
  </svg>
);

const RefreshIcon = (attrs: { class?: any }) => (
  <svg {...attrs} width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4m-4 4a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"
    />
  </svg>
);

const CollapseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M13.79 10.21a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42l-2.5-2.5a1 1 0 0 0-.33-.21 1 1 0 0 0-.76 0 1 1 0 0 0-.33.21l-2.5 2.5a1 1 0 0 0 1.42 1.42l.79-.8v5.18l-.79-.8a1 1 0 0 0-1.42 1.42l2.5 2.5a1 1 0 0 0 .33.21.94.94 0 0 0 .76 0 1 1 0 0 0 .33-.21l2.5-2.5a1 1 0 0 0-1.42-1.42l-.79.8V9.41ZM7 4h10a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2m10 16H7a1 1 0 0 0 0 2h10a1 1 0 0 0 0-2"
    />
  </svg>
);

const SettingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M3.34 17a10 10 0 0 1-.978-2.326 3 3 0 0 0 .002-5.347A10 10 0 0 1 4.865 4.99a3 3 0 0 0 4.631-2.674 10 10 0 0 1 5.007.002 3 3 0 0 0 4.632 2.672A10 10 0 0 1 20.66 7c.433.749.757 1.53.978 2.326a3 3 0 0 0-.002 5.347 10 10 0 0 1-2.501 4.337 3 3 0 0 0-4.631 2.674 10 10 0 0 1-5.007-.002 3 3 0 0 0-4.632-2.672A10 10 0 0 1 3.34 17m5.66.196a5 5 0 0 1 2.25 2.77q.75.071 1.499.001A5 5 0 0 1 15 17.197a5 5 0 0 1 3.525-.565q.435-.614.748-1.298A5 5 0 0 1 18 12c0-1.26.47-2.437 1.273-3.334a8 8 0 0 0-.75-1.298A5 5 0 0 1 15 6.804a5 5 0 0 1-2.25-2.77q-.75-.071-1.499-.001A5 5 0 0 1 9 6.803a5 5 0 0 1-3.525.565 8 8 0 0 0-.748 1.298A5 5 0 0 1 6 12a5 5 0 0 1-1.273 3.334 8 8 0 0 0 .75 1.298A5 5 0 0 1 9 17.196M12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
    />
  </svg>
);

const FullscreenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M16 3h6v6h-2V5h-4V3zM2 3h6v2H4v4H2V3zm18 16v-4h2v6h-6v-2h4zM4 19h4v2H2v-6h2v4z"
    />
  </svg>
);

const ExitFullscreenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M18 7h4v2h-6V3h2v4zM8 9H2V7h4V3h2v6zm10 8v4h-2v-6h6v2h-4zM8 15v6H6v-4H2v-2h6z"
    />
  </svg>
);

const props = {
  /** 头部最左边的标题 */
  title: {
    type: String,
    default: "列表"
  },
  /** 对于树形表格，如果想启用展开和折叠功能，传入当前表格的ref即可 */
  tableRef: {
    type: Object as PropType<any>
  },
  /** 需要展示的列 */
  columns: {
    type: Array as PropType<Array<TableColumns>>,
    default: () => []
  },
  isExpandAll: {
    type: Boolean,
    default: true
  },
  tableKey: {
    type: [String, Number] as PropType<string | number>,
    default: "0"
  },
  locale: {
    type: Object as PropType<PureTableBarLocale>,
    default: () => ({})
  },
  formatLabel: {
    type: Function as PropType<(label: string) => string>,
    default: undefined
  }
};

export default defineComponent({
  name: "PureTableBar",
  props,
  emits: ["refresh", "fullscreen", "change"],
  setup(props, { emit, slots, attrs }) {
    const size = ref<"large" | "default" | "small">("default");
    const loading = ref(false);
    const checkAll = ref(true);
    const isFullscreen = ref(false);
    const isIndeterminate = ref(false);
    const instance = getCurrentInstance()!;
    const isExpandAll = ref(props.isExpandAll);

    const resolveText = (
      localeKey: keyof PureTableBarLocale,
      i18nKey: string
    ): string => {
      if (props.locale?.[localeKey]) return props.locale[localeKey]!;
      const globalT = (instance?.appContext.config.globalProperties as any)?.$t;
      if (typeof globalT === "function") {
        const translated = globalT(i18nKey);
        if (translated && translated !== i18nKey) return translated;
      }
      return DEFAULT_LOCALE[localeKey];
    };

    const resolveLabel = (label: string): string => {
      if (!label) return "";
      if (props.formatLabel) return props.formatLabel(label);
      const globalT = (instance?.appContext.config.globalProperties as any)?.$t;
      if (typeof globalT === "function") {
        const translated = globalT(label);
        if (translated && translated !== label) return translated;
      }
      return label;
    };

    const filterColumns = computed(() => {
      return cloneDeep(props?.columns ?? []).filter((column: any) =>
        isBoolean(column?.hide)
          ? !column.hide
          : !(isFunction(column?.hide) && column?.hide())
      );
    });
    const checkedColumns = ref<string[]>(
      getKeyList(cloneDeep(filterColumns.value ?? []), "label")
    );
    const checkColumnList = ref<string[]>(
      getKeyList(cloneDeep(props?.columns ?? []), "label")
    );
    const dynamicColumns = ref<any[]>(cloneDeep(props?.columns ?? []));

    const getDropdownItemStyle = computed(() => {
      return (s: string) => ({
        background: s === size.value ? "var(--el-color-primary)" : "",
        color: s === size.value ? "#fff" : "var(--el-text-color-primary)"
      });
    });

    const renderClass = computed(() => [
      "funui-table-bar-wrap",
      isFullscreen.value ? "funui-table-bar-wrap--fullscreen" : ""
    ]);

    function onReFresh() {
      loading.value = true;
      emit("refresh");
      delay(500).then(() => (loading.value = false));
    }

    function onExpand() {
      isExpandAll.value = !isExpandAll.value;
      if (props.tableRef?.data) {
        toggleRowExpansionAll(props.tableRef.data, isExpandAll.value);
      }
    }

    function onFullscreen() {
      isFullscreen.value = !isFullscreen.value;
      emit("fullscreen", isFullscreen.value);
    }

    function toggleRowExpansionAll(data: any[], isExpansion: boolean) {
      data.forEach(item => {
        props.tableRef?.toggleRowExpansion?.(item, isExpansion);
        if (item.children !== undefined && item.children !== null) {
          toggleRowExpansionAll(item.children, isExpansion);
        }
      });
    }

    function handleCheckAllChange(val: boolean | string | number) {
      const checked = Boolean(val);
      checkedColumns.value = checked ? [...checkColumnList.value] : [];
      isIndeterminate.value = false;
      dynamicColumns.value.forEach(column => {
        column.hide = !checked;
      });
    }

    function handleCheckedColumnsChange(value: Array<string | number>) {
      checkedColumns.value = value as string[];
      const checkedCount = value.length;
      checkAll.value = checkedCount === checkColumnList.value.length;
      isIndeterminate.value =
        checkedCount > 0 && checkedCount < checkColumnList.value.length;
    }

    function handleCheckColumnListChange(
      val: boolean | string | number,
      label: string
    ) {
      const target = dynamicColumns.value.find(
        item => resolveLabel(item.label) === resolveLabel(label)
      );
      if (target) target.hide = !val;
    }

    async function onReset() {
      checkAll.value = true;
      isIndeterminate.value = false;
      dynamicColumns.value = cloneDeep(props?.columns ?? []);
      checkColumnList.value = getKeyList(
        cloneDeep(props?.columns ?? []),
        "label"
      );
      checkedColumns.value = getKeyList(
        cloneDeep(filterColumns.value),
        "label"
      );
    }

    const handleChange = () => {
      emit("change", {
        dynamicColumns: dynamicColumns.value,
        size: size.value,
        renderClass: slots?.default ? "" : renderClass.value
      });
    };

    watch(
      () => props.columns,
      () => {
        onReset();
      },
      { deep: true }
    );

    watch(
      () => [dynamicColumns.value, renderClass.value],
      () => {
        handleChange();
      },
      { deep: true, immediate: true }
    );

    const sizeChange = (event: MouseEvent, val: "large" | "default" | "small") => {
      event.stopPropagation();
      size.value = val;
      handleChange();
    };

    const dropdown = {
      dropdown: () => (
        <ElDropdownMenu class="translation" teleported={false}>
          <ElDropdownItem
            style={getDropdownItemStyle.value("large")}
            onClick={(event: MouseEvent) => sizeChange(event, "large")}
          >
            {resolveText("loose", "tableBar.loose")}
          </ElDropdownItem>
          <ElDropdownItem
            style={getDropdownItemStyle.value("default")}
            onClick={(event: MouseEvent) => sizeChange(event, "default")}
          >
            {resolveText("default", "tableBar.default")}
          </ElDropdownItem>
          <ElDropdownItem
            style={getDropdownItemStyle.value("small")}
            onClick={(event: MouseEvent) => sizeChange(event, "small")}
          >
            {resolveText("compact", "tableBar.compact")}
          </ElDropdownItem>
        </ElDropdownMenu>
      )
    };

    let sortableInstance: Sortable | null = null;
    /** 列展示拖拽排序 */
    const rowDrop = (event: { preventDefault: () => void }) => {
      event.preventDefault();
      if (sortableInstance) return;
      nextTick(() => {
        const refEl = instance?.proxy?.$refs[
          `GroupRef${unref(props.tableKey)}`
        ] as any;
        const wrapper: HTMLElement | undefined = refEl?.$el?.firstElementChild;
        if (!wrapper) return;
        sortableInstance = Sortable.create(wrapper, {
          animation: 300,
          handle: ".drag-btn",
          onEnd: ({ newIndex, oldIndex, item }) => {
            if (oldIndex == null || newIndex == null) return;
            const targetThElem = item;
            const wrapperElem = targetThElem.parentNode as HTMLElement;
            const oldColumn = dynamicColumns.value[oldIndex];
            const newColumn = dynamicColumns.value[newIndex];
            if (oldColumn?.fixed || newColumn?.fixed) {
              const oldThElem = wrapperElem.children[oldIndex] as HTMLElement;
              if (newIndex > oldIndex) {
                wrapperElem.insertBefore(targetThElem, oldThElem);
              } else {
                wrapperElem.insertBefore(
                  targetThElem,
                  oldThElem ? oldThElem.nextElementSibling : oldThElem
                );
              }
              return;
            }
            const currentRow = dynamicColumns.value.splice(oldIndex, 1)[0];
            dynamicColumns.value.splice(newIndex, 0, currentRow);
          }
        });
      });
    };

    const isFixedColumn = (label: string) => {
      return dynamicColumns.value.find(
        item => resolveLabel(item.label) === resolveLabel(label)
      )?.fixed;
    };

    const reference = {
      reference: () => (
        <button
          type="button"
          class="table-tool"
          title={resolveText("columnSettings", "tableBar.columnSettings")}
          aria-label={resolveText("columnSettings", "tableBar.columnSettings")}
        >
          <SettingIcon />
        </button>
      )
    };

    return () => (
      <div {...attrs} class={[slots?.default ? renderClass.value : ""]}>
        <div class="table-toolbar">
          {slots?.title ? (
            slots.title()
          ) : (
            <p class="funui-table-bar__title">{props.title}</p>
          )}
          <div class="table-tools">
            {slots?.buttons ? (
              <div class="table-actions">{slots.buttons()}</div>
            ) : null}
            {props.tableRef?.size ? (
              <button
                type="button"
                class="table-tool"
                title={
                  isExpandAll.value
                    ? resolveText("fold", "tableBar.fold")
                    : resolveText("unfold", "tableBar.unfold")
                }
                aria-label={
                  isExpandAll.value
                    ? resolveText("fold", "tableBar.fold")
                    : resolveText("unfold", "tableBar.unfold")
                }
                onClick={onExpand}
              >
                <ExpandIcon
                  style={{
                    transform: isExpandAll.value ? "none" : "rotate(-90deg)"
                  }}
                />
              </button>
            ) : null}
            <button
              type="button"
              class="table-tool"
              title={resolveText("refresh", "tableBar.refresh")}
              aria-label={resolveText("refresh", "tableBar.refresh")}
              onClick={onReFresh}
            >
              <RefreshIcon class={loading.value ? "funui-table-bar__spin" : ""} />
            </button>
            <ElDropdown v-slots={dropdown} trigger="click">
              <button
                type="button"
                class="table-tool"
                title={resolveText("density", "tableBar.density")}
                aria-label={resolveText("density", "tableBar.density")}
              >
                <CollapseIcon />
              </button>
            </ElDropdown>

            <ElPopover
              v-slots={reference}
              placement="bottom-start"
              popper-style={{ padding: 0 }}
              width="200"
              trigger="click"
            >
              <div class="funui-table-bar__top">
                <ElCheckbox
                  label={resolveText("columnDisplay", "tableBar.columnDisplay")}
                  v-model={checkAll.value}
                  indeterminate={isIndeterminate.value}
                  onChange={(value: any) => handleCheckAllChange(value)}
                />
                <ElButton type="primary" link onClick={() => onReset()}>
                  {resolveText("reset", "buttons.reset")}
                </ElButton>
              </div>

              <div class="funui-table-bar__list">
                <ElScrollbar max-height="36vh">
                  <ElCheckboxGroup
                    ref={`GroupRef${unref(props.tableKey)}`}
                    modelValue={checkedColumns.value}
                    onChange={(value: any) => handleCheckedColumnsChange(value)}
                  >
                    <ElSpace
                      direction="vertical"
                      alignment="flex-start"
                      size={0}
                    >
                      {checkColumnList.value.map((item, index) => (
                        <div class="funui-table-bar__row" key={index}>
                          <DragIcon
                            class={[
                              "drag-btn funui-table-bar__drag",
                              isFixedColumn(item)
                                ? "funui-table-bar__drag--nodrop"
                                : "funui-table-bar__drag--grab"
                            ]}
                            onMouseenter={(event: {
                              preventDefault: () => void;
                            }) => rowDrop(event)}
                          />
                          <ElCheckbox
                            label={item}
                            value={item}
                            onChange={(value: any) =>
                              handleCheckColumnListChange(value, item)
                            }
                          >
                            <span
                              title={resolveLabel(item)}
                              class="funui-table-bar__label"
                            >
                              {resolveLabel(item)}
                            </span>
                          </ElCheckbox>
                        </div>
                      ))}
                    </ElSpace>
                  </ElCheckboxGroup>
                </ElScrollbar>
              </div>
            </ElPopover>

            <button
              type="button"
              class="table-tool"
              title={
                isFullscreen.value
                  ? resolveText("exitFullscreen", "tableBar.exitFullscreen")
                  : resolveText("fullscreen", "tableBar.fullscreen")
              }
              aria-label={
                isFullscreen.value
                  ? resolveText("exitFullscreen", "tableBar.exitFullscreen")
                  : resolveText("fullscreen", "tableBar.fullscreen")
              }
              onClick={onFullscreen}
            >
              {isFullscreen.value ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            </button>
          </div>
        </div>
        {slots?.default &&
          slots.default({
            size: size.value,
            dynamicColumns: dynamicColumns.value
          })}
      </div>
    );
  }
});
