export interface ThemeConfig {
    brandId: string;
    brandName: string;
    components: {
        buttonRadius: string;
    };
}

const themeTenantAlpha: ThemeConfig = {
    brandId: "tenant-alpha",
    brandName: "Acme Corp",
    components: {
        buttonRadius: "4px",
    },
};

export default themeTenantAlpha;

