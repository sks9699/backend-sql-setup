const local = {
    HOST: "",
    USER: "",
    PASSWORD: "",
    DB: "",    
    dialect: "mysql",     
    pool: {     
    max: 5,    
    min: 0,    
    acquire: 30000,    
    idle: 10000    
    }    
};

const staging = {
    HOST: "",
    USER: "",
    PASSWORD: "",
    DB: "",    
    dialect: "mysql",    
    pool: {    
    max: 5,    
    min: 0,    
    acquire: 30000,    
    idle: 10000    
    }    
};

module.exports = {
    local,
    staging
}