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





// import { central, db1, db2, db3, vault } from "../308-3Assigns/databases.js";

// async function getUserData(id) {
//   const dbs = { db1, db2, db3 }; 

//   try {
//     //  Validate id
//     if (isNaN(id) || id < 1 || id > 10) {
//       throw new Error(`Invalid ID: ${id}`);
//     }

   
//     const dbName = await central(id);

//     //  from vault 
//     const personalInfo = await vault(id);

//     //  database 
//     if (!dbs[dbName]) {
//       throw new Error(`Database ${dbName} not found`);
//     }
//     const dbInfo = await dbs[dbName](id);

//     //  Combine results
//     return {
//       id: id,
//       name: personalInfo.name,
//       username: dbInfo.username,
//       email: personalInfo.email,
//       address: personalInfo.address,
//       phone: personalInfo.phone,
//       website: dbInfo.website,
//       company: dbInfo.company
//     };

//   } catch (err) {
//     //  Reject with error
//     return Promise.reject(`Error fetching user data: ${err.message}`);
//   }
// }


// getUserData(3)
//   .then(user => console.log("User Data:", user))
//   .catch(err => console.error(err));

// getUserData(11) 
//   .then(user => console.log(user))
//   .catch(err => console.error(err));




async function getUserData(id) {
  // database names to functions
  const dbs = { db1, db2, db3 };

  try {
    
    const dbName = await central(id);

    if (!dbs[dbName]) {
      throw new Error(`Invalid database reference: ${dbName}`);
    }

   
    const [vaultData, dbData] = await Promise.all([
      vault(id),           // personal data
      dbs[dbName](id)      // username, website, company
    ]);

    // Combine and return result
    return {
      id,
      name: vaultData.name,
      username: dbData.username,
      email: vaultData.email,
      address: {
        street: vaultData.address.street,
        suite: vaultData.address.suite,
        city: vaultData.address.city,
        zipcode: vaultData.address.zipcode,
        geo: {
          lat: vaultData.address.geo.lat,
          lng: vaultData.address.geo.lng
        }
      },
      phone: vaultData.phone,
      website: dbData.website,
      company: {
        name: dbData.company.name,
        catchPhrase: dbData.company.catchPhrase,
        bs: dbData.company.bs
      }
    };

  } catch (err) {
    // Proper error handling
    return Promise.reject(`Error retrieving data: ${err.message}`);
  }
}

// part

async function getUserData(id) {
  const dbs = { db1, db2, db3 };

  try {
    //  Get which DB to query
    const dbName = await central(id);

    if (!dbs[dbName]) {
      throw new Error(`Invalid database reference: ${dbName}`);
    }

    // Fetch vault and user DB concurrently
    const [vaultData, dbData] = await Promise.all([
      vault(id),
      dbs[dbName](id)
    ]);

    //  Combine results 
    return {
      id,
      name: vaultData.name,
      username: dbData.username,
      email: vaultData.email,
      address: {
        street: vaultData.address.street,
        suite: vaultData.address.suite,
        city: vaultData.address.city,
        zipcode: vaultData.address.zipcode,
        geo: {
          lat: vaultData.address.geo.lat,
          lng: vaultData.address.geo.lng
        }
      },
      phone: vaultData.phone,
      website: dbData.website,
      company: {
        name: dbData.company.name,
        catchPhrase: dbData.company.catchPhrase,
        bs: dbData.company.bs
      }
    };

  } catch (err) {
    return Promise.reject(`Error retrieving data: ${err.message}`);
  }
}