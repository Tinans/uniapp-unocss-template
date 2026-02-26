export {}

declare module 'vue' {
    type Hooks = App.AppInstance & Page.PageInstance
    // @ts-ignore
    type ComponentCustomOptions = Hooks
}
