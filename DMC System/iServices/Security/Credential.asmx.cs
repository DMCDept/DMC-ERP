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
    /// Summary description for Credential
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Credential : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetCredentials(string User, string Email, string Pass)
        {
            string result = "";
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;

            MachineName = low.Encrypt(MachineName, hallmark);

            hallmark = low.Encrypt(hallmark, hallmark);
            string UserName = low.Encrypt(User, hallmark);
            string Mail = low.Encrypt(Email, hallmark);
            string Password = low.Encrypt(Pass, hallmark);

            

            result = "<c>";
            result += "  <h>" + hallmark + "</h>";
            result += "  <m>" + MachineName + "</m>";
            result += "  <u>" + UserName + "</u>";
            result += "  <e>" + Mail + "</e>";
            result += "  <p>" + Password + "</p>";
            result += "</c>";
            return result;
        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetCredentialsJson(string User, string Email, string Pass)
        {
            string result = "";
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;

            MachineName = low.Encrypt(MachineName, Hallmark);

            string hallmark = low.Encrypt(Hallmark, Hallmark);
            string UserName = low.Encrypt(User, Hallmark);
            string Mail = low.Encrypt(Email, Hallmark);
            string Password = low.Encrypt(Pass, Hallmark);


            iCore.Web.ToJson.Array arry;
            string[] arr = new string[5];

            arr[0] = "\"h\":\"" + hallmark + "\",";
            arr[1] = "\"m\":\"" + MachineName + "\",";
            arr[2] = "\"u\":\"" + UserName + "\",";
            arr[3] = "\"e\":\"" + Mail + "\",";
            arr[4] = "\"p\":\"" + Password + "\"";

            arry = new iCore.Web.ToJson.Array(arr);
            result = arry.Get();
            return result;
        }



        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetCredentialJson()
        {
            string result = "";
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;

            MachineName = low.Encrypt(MachineName, Hallmark);

            string hallmark = low.Encrypt(Hallmark, Hallmark);

            string User = HttpContext.Current.User.Identity.Name;
            string UserName = low.Encrypt(User, Hallmark);


            iCore.Web.ToJson.Array arry;
            string[] arr = new string[5];

            arr[0] = "\"h\":\"" + hallmark + "\",";
            arr[1] = "\"m\":\"" + MachineName + "\",";
            arr[2] = "\"u\":\"" + UserName + "\"";

            arry = new iCore.Web.ToJson.Array(arr);
            result = arry.Get();
            return result;
        }
    }
}
