using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;

namespace DMC_System.iServices.Security
{
    /// <summary>
    /// Summary description for Encryption
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Encryption : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Encrypt(string plainText)
        {
            string result = "";
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();
            result = low.Encrypt(plainText, "");
            return result;
        }

    }
}
