import { central, db1, db2, db3, vault } from "../308-3Assigns/databases.js";

// async function getUserData(id) {
//   const dbs = {
//     db1: db1,
//     db2: db2,
//     db3: db3,
//   };

//   try {
//     if (isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);

//     const centralReturn = await central(id);

//     const basicInfo = await dbs[centralReturn](id);

//     const secureInfo = await vault(id);

//     return { id, ...basicInfo, ...secureInfo };

//   } catch (err) {
//     console.error(` Error - ${err.message}`);
//     process.exit(1);
//   }
// }

// getUserData(2);


// import { central, db1, db2, db3, vault } from "./databases.js";

// async function getUserData(id) {
//   const dbs = { db1, db2, db3 };

//   try {
//     // Validate input
//     if (isNaN(id) || id === undefined) {
//       throw new Error("Incorrect ID Input");
//     }

//     // Find which database the user belongs to
//     const dbName = await central(id);

//     // Fetch data from the correct database
//     const basicInfo = await dbs[dbName](id);

//     // Fetch secure data from vault
//     const secureInfo = await vault(id);

//     // Merge all info into one object
//     return { id, ...basicInfo, ...secureInfo };

//   } catch (err) {
//     console.error(`Error - ${err.message}`);
//     process.exit(1);
//   }
// }


// getUserData(2)
//   .then(user => console.log("User Data:", user))
//   .catch(err => console.error("Failed:", err.message));





import { central, db1, db2, db3, vault } from "../308-3Assigns/databases.js";

async function getUserData(id) {
  const dbs = { db1, db2, db3 }; 

  try {
    //  Validate id
    if (isNaN(id) || id < 1 || id > 10) {
      throw new Error(`Invalid ID: ${id}`);
    }

   
    const dbName = await central(id);

    //  from vault 
    const personalInfo = await vault(id);

    //  database 
    if (!dbs[dbName]) {
      throw new Error(`Database ${dbName} not found`);
    }
    const dbInfo = await dbs[dbName](id);

    //  Combine results
    return {
      id: id,
      name: personalInfo.name,
      username: dbInfo.username,
      email: personalInfo.email,
      address: personalInfo.address,
      phone: personalInfo.phone,
      website: dbInfo.website,
      company: dbInfo.company
    };

  } catch (err) {
    //  Reject with error
    return Promise.reject(`Error fetching user data: ${err.message}`);
  }
}


getUserData(3)
  .then(user => console.log("User Data:", user))
  .catch(err => console.error(err));

getUserData(11) 
  .then(user => console.log(user))
  .catch(err => console.error(err));