### Steps to reproduce

1. 使用 `ConfigProvider` 设置自定义 `fontSize` token（例如 22）
2. 渲染 `Pagination` 组件，设置 `size="small"`、`showSizeChanger`、`showTotal`
3. 观察翻页器各元素的垂直对齐情况

### What is expected?

Pagination 组件内所有元素（总数文本、页码按钮、省略号、每页条数下拉框）应垂直居中对齐。

### What is actually happening?

页码按钮和每页条数下拉框（Select）的垂直位置不一致，存在明显的上下错位。字体越大，错位越明显。

| Environment | Info |
| --- | --- |
| antd | 6.1.4 |
| React | 19.x |
| System | Windows |
| Browser | Chrome |

---

<!-- 以下为备注，提交时可删除 -->

**复现代码核心部分：**

```tsx
<ConfigProvider
  theme={{
    token: {
      fontSize: 22,
    },
  }}
>
  <Pagination
    size="small"
    total={100}
    pageSize={10}
    showSizeChanger
    showTotal={(total) => `共 ${total} 条`}
  />
</ConfigProvider>
```
