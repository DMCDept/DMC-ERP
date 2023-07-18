using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using DMC_System.iServices.Accounts;
using DMC_System.iServices.Core.Wrm;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Account_Aging : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Account_Aging()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }




        bool Accept(string name)
        {
            bool resultAccount_Aging = false;
            switch (name)
            {
                case "ChartQID": resultAccount_Aging = true; break;
                case "iQID": resultAccount_Aging = true; break;
                case "iUID": resultAccount_Aging = true; break;
                case "Name": resultAccount_Aging = true; break;
                case "Description": resultAccount_Aging = true; break;
                case "Profile": resultAccount_Aging = true; break;
                case "Impact": resultAccount_Aging = true; break;
                case "iAccountQID": resultAccount_Aging = true; break;
                case "iEntry": resultAccount_Aging = true; break;
                case "iEntryTime": resultAccount_Aging = true; break;
                case "iEntrySystem": resultAccount_Aging = true; break;
                case "iEntryDevice": resultAccount_Aging = true; break;
                case "iModify": resultAccount_Aging = true; break;
                case "iModifyTime": resultAccount_Aging = true; break;
                case "iModifySystem": resultAccount_Aging = true; break;
                case "iModifyDevice": resultAccount_Aging = true; break;
                case "iLangiUID": resultAccount_Aging = true; break;
                case "iLangName": resultAccount_Aging = true; break;
                case "iLangDescription": resultAccount_Aging = true; break;
                case "iLangSettings": resultAccount_Aging = true; break;
                case "iLangValidator": resultAccount_Aging = true; break;
                case "ChartQID_Name": resultAccount_Aging = true; break;
                case "iLangChartQID_Name": resultAccount_Aging = true; break;
                case "iAccountQID_Name": resultAccount_Aging = true; break;
                case "iLangiAccountQID_Name": resultAccount_Aging = true; break;
                default: resultAccount_Aging = false; break;
            }
            return resultAccount_Aging;
        }





        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Accounts_Sp_Qry_Aging(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? ProfileQID = null;
            if (Data[1].Length != 0)
                ProfileQID = new Guid(Data[1]);

            System.Guid? AccountQID = null;
            if (Data[2].Length != 0)
                AccountQID = new Guid(Data[2]);

            System.DateTime? AgeDate = null;
            if (Data[3] != null && Data[3].Length != 0)
                AgeDate = Convert.ToDateTime(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Account_Aging Account_Aging = new iCore.Gld.iGld_Account_Aging(Hallmark);

            try
            {
                Account_Aging.iGld_Accounts_Sp_Qry_Aging(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ProfileQID,
             AccountQID,
             AgeDate,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText
            );
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Account_Aging.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Account_Aging.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType();
                    string value = dr[dc.ColumnName].ToString();

                    if (dc.ColumnName != "AccountQID_iUID" &&
                        dc.ColumnName != "AccountQID_Name" &&
                        dc.ColumnName != "AccountQID_Impact")
                        row.Add(dc.ColumnName, formatDataType.GetDecimalValue(value, 2));
                    else
                        row.Add(dc.ColumnName, value);
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }









    }
}
