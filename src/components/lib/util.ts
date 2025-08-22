export const showNextPage=(res:Response)=>{
try{
    const linkHeader=res && res.headers && res.headers.get("link")    
    if(linkHeader && linkHeader.includes("rel=\"next\"")){
        const match = linkHeader.match(/<([^>]+)>; rel="next"/);
        return match
    }
    else{
        return null
    }
}
catch(error:any|Error){
    return null
}
}