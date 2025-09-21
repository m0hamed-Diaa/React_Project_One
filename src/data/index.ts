import type { IFormInput } from "../interfaces/index";

export const formInputList: IFormInput[] = [
    {
        label: "Username:",
        type: "text",
        id:"username",
        name:"username",
    },
    {
        label: "Email:",
        type: "email",
        id:"email",
        name:"email",
    },
    {
        label: "Address:",
        type: "text",
        id:"address",
        name:"address",
    },
    {
        label: "Phone:",
        type: "text",
        id:"phone",
        name:"phone",
    },
    {
        label: "Password:",
        type: "password",
        id:"password",
        name:"password",
    },
];