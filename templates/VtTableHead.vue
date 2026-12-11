<template>
    <thead :class="props.class">
    <slot-content :render="props.slots.prependHead"/>
    <vt-headings-row/>
    <slot-content :render="props.slots.beforeFilters"/>
    <vt-filters-row v-if="props.opts.filterByColumn && props.opts.filterable"/>
    <slot-content :render="props.slots.afterFilters"/>
    </thead>
</template>

<script>
    import VtHeadingsRow from "@onebeyond/v-tables-3/compiled/components/VtHeadingsRow";
    import VtFiltersRow from "@onebeyond/v-tables-3/compiled/components/VtFiltersRow";

    // The slots you pass to the table (prependHead, beforeFilters, afterFilters) arrive as functions:
    // this renders one, or nothing when the slot wasn't passed
    const SlotContent = ({render}) => typeof render === 'function' ? render() : render

    export default {
        name: "MyTableHead",
        props:['props'],
        components:{
            VtHeadingsRow,
            VtFiltersRow,
            SlotContent
        }
    }
</script>
