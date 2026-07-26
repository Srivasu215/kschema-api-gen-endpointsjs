import fixRoutesJs from "express-fix-routes-js";

const startFunc = async ({ appJsPath, endpoint, inShowLog = true }) => {
    await fixRoutesJs({
        showLog: true,
        endPointsJsPath: appJsPath,
        inActionName: endpoint,
        inFolderName: endpoint,
        inGetType: "simple"
    });
};

export default startFunc;