<template>
    <th v-on="props.thEvents"
        v-bind="props.thAttrs"
    >
        <span class="VueTables__heading" :title="props.title">
            <heading-content :content="props.heading"/>
        </span>
        <vt-sort-control/>
    </th>
</template>

<script>
    import VtSortControl from "@onebeyond/v-tables-3/compiled/components/VtSortControl";

    // `props.heading` is the heading's text, or vnodes when a heading function or slot renders it
    const HeadingContent = ({content}) => content

    export default {
        name: "MyTableHeading",
        components: {
            VtSortControl,
            HeadingContent
        },
        props: ['props']
    }
</script>
