using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;

namespace DMC_System.iServices.Utilities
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
        public string Encrypt(string Data)
        {
            string result = "";
            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();
            result = low.Decrypt(Data, hallmark);
            return result;
        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetMachineName()
        {
            string result = "";
            string plainText = HttpContext.Current.Server.MachineName;
            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();
            result = low.Encrypt(plainText, hallmark);
            return result;
        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetHallmark()
        {
            string result = "";
            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            string plainText = hallmark;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();
            result = low.Encrypt(plainText, hallmark);
            return result;
        }

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetCredential()
        {
            string result = "";
            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            string MachineName = HttpContext.Current.Server.MachineName;
            
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string plainText = MachineName;
            MachineName = low.Encrypt(plainText, hallmark);
            plainText = hallmark;
            string Hallmark = low.Encrypt(plainText, hallmark);


            string User = HttpContext.Current.User.Identity.Name;
            string UserName = low.Encrypt(User, hallmark);

            iCore.Web.ToJson.Array arry;
            string[] arr = new string[5];

            arr[0] = "\"h\":\"" + Hallmark + "\",";
            arr[1] = "\"m\":\"" + MachineName + "\",";
            arr[2] = "\"u\":\"" + UserName + "\"";

            arry = new iCore.Web.ToJson.Array(arr);
            result = arry.Get();

            return result;
        }

    }
}
