const cookieConfig = {
    httpOnly: true, 
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000 
}

class CookiesService {
    getData = (req, key) => {
        return req.cookies[key]
    }

    setData = (res, key, value) => {
        res.cookie(key, value, cookieConfig)
    }

    clearData = (res, key) => {
        res.clearCookie(key)
    }

    setAccessToken = (res, value) => {
        res.cookie("accessToken", value, {
            httpOnly: true, // http
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000 //1[h]
        })
    }

   

    getAccessToken = (req) => {
        return req.cookies["accessToken"] ||
    req.headers.authorization?.replace("Bearer ", "");
    }

  
    clearTokens = (res) => {
        this.clearData(res, "accessToken");
    }
}

module.exports = new CookiesService();