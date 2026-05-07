import {test as base, expect} from '@playwright/test';

type UserCredentials = {
    
    username: string;
    password: string;
};

type UserRegistration = {

    userFirstName: string;
    userLastName: string;
    userTitle: string;
    userEmail: string;
    userPhone: number;
    userEmployee: string;
    userCompany: string;
    userCountry: string;

};

type MyFixtures = {
    user: UserCredentials;
};

type MyFixtures1 = {
    user1: UserRegistration;
};

export const testData = base.extend<MyFixtures>({

    user : async({}, use) =>{

        const data = {
               
            username: "standard_user",
            password: "secret_sauce"

        }
        await use(data);

    }

})

export const testData1 = base.extend<MyFixtures1>({

    user1: async({}, use) =>{

        const data = {

            userFirstName: "Ranjith",
            userLastName: "Swamy",
            userTitle: "Campus",
            userEmail: "name1!C@gmail.com",
            userPhone: 1234567890,
            userEmployee: "Neway",
            userCompany: "Cotton",
            userCountry: "US"
        }
        await use(data);
    }

})