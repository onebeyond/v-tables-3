<template>
    <table v-bind="props.tableAttrs">
        <caption v-if="props.caption">{{props.caption}}</caption>
        <vt-table-head/>
        <slot-content :render="props.slots.beforeBody"/>
        <vt-table-body/>
        <slot-content :render="props.slots.afterBody"/>
    </table>

</template>

<script>
    import VtTableHead from '@onebeyond/v-tables-3/compiled/components/VtTableHead'
    import VtTableBody from '@onebeyond/v-tables-3/compiled/components/VtTableBody'

    // The slots you pass to the table (beforeBody, afterBody) arrive as functions: this
    // renders one, or nothing when the slot wasn't passed
    const SlotContent = ({render}) => typeof render === 'function' ? render() : render

    export default {
        name: "MyTable",
        props: ['props'],
        components: {
            VtTableHead,
            VtTableBody,
            SlotContent
        }
    }
</script>
