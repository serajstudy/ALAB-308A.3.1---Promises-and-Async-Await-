import { central, db1, db2, db3, vault } from "./databases.js";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };

  try {
    if (isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);

    const centralReturn = await central(id);

    const basicInfo = await dbs[centralReturn](id);

    const secureInfo = await vault(id);

    return { id, ...basicInfo, ...secureInfo };

  } catch (err) {
    console.error(`❌ Error - ${err.message}`);
    process.exit(1);
  }
}

getUserData(2);