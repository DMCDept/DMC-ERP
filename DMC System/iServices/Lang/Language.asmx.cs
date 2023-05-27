using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script;
using System.Web.Script.Services;
using System.Web.Script.Serialization;
using iCore.Settings;

namespace DMC_System.iServices.Lang
{
    /// <summary>
    /// Summary description for Language
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Language : System.Web.Services.WebService
    {

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetLangs()
        {
            string result;

            string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;

            iCore.Settings.Languages languages = new Languages(Hallmark);
            
            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            JavaScriptSerializer Js = new JavaScriptSerializer();

            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();

            Dictionary<string, string> row;

            foreach (System.Xml.XmlNode l in langs)
            {
                row = new Dictionary<string, string>();
                row.Add("NodeName", l.Name);
                row.Add("Name", l.Attributes["Name"].Value);
                row.Add("NaturalName", l.Attributes["NaturalName"].Value);
                row.Add("Class", l.Attributes["Class"].Value);
                row.Add("Icon", l.Attributes["Icon"].Value);
                row.Add("NativeName", l.Attributes["NativeName"].Value);
                row.Add("Direction", l.Attributes["Direction"].Value);
                rows.Add(row);
            }

            result = Js.Serialize(rows);


            return result;
        }
    }
}
