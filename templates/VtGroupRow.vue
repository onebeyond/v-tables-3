<template>
    <tr :class="`VueTables__group-row VueTables__group-row--${props.level}`"
        @click="props.toggleGroupDirection">
        <td :colspan="props.colspan">
            <!-- Togglable group (toggleGroups: true)-->
            <button v-if="props.canToggleGroup"
                    :class="props.theme.button"
                    @click="props.toggleGroup(props.groupValue, $event)">{{props.groupValue}}
                <span :class="`VueTables__group-toggler ${props.groupToggleIcon(props.groupValue)}`"></span>
            </button>
            <!--  Non-togglable group (toggleGroups: false) -->
            <span v-else>{{props.groupValue}}</span>
            <!--  Meta data slot (`groupMeta` option + the `__group_meta` slot) -->
            <meta-content :content="props.slot"/>
        </td>
    </tr>
</template>

<script>
    // `props.slot` is the rendered `__group_meta` slot for this group, or an empty string
    const MetaContent = ({content}) => content

    export default {
        name: "MyGroupRow",
        props: ['props'],
        components: {
            MetaContent
        }
    }
</script>
