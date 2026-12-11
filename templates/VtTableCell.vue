<template>
    <td :tabindex="props.tabIndex" :class="props.classes">
        <cell-content :content="props.content"/>
    </td>
</template>

<script>
    // `props.content` is what the cell holds: text, or vnodes when a column template or slot renders it
    const CellContent = ({content}) => content

    export default {
        name: "MyTableCell",
        props: ['props'],
        components: {
            CellContent
        }
    }
</script>
