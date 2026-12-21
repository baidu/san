import san from "../index";

interface User {
    name: string;
}

// 省略泛型时，data 的类型由 initData 的返回类型推断，其中的可选属性应保持可选
const Profile = san.defineComponent({
    template: '<p s-if="user">{{user.name}}</p>',

    initData(): {user?: User, visits: number} {
        return {visits: 0};
    },

    attached() {
        // @ts-expect-error user 可能为 undefined
        this.d.user.name;
    }
});

const profile = new Profile();
profile.d.visits.toFixed(); // number
profile.d.user?.name; // string | undefined

// @ts-expect-error user 可能为 undefined
profile.d.user.name;

// @ts-expect-error user 可能为 undefined
profile.data.get('user').name;

const ProfileTemplate = san.defineTemplateComponent({
    template: '<p s-if="user">{{user.name}}</p>',

    initData(): {user?: User} {
        return {};
    }
});

// @ts-expect-error user 可能为 undefined
new ProfileTemplate().data.get('user').name;
