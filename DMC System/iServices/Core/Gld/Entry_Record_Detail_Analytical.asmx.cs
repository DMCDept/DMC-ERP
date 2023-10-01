using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Security.Cryptography;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Entry_Record_Detail_Analytical
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Entry_Record_Detail_Analytical : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Entry_Record_Detail_Analytical()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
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
            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Gld.iGld_Entry_Record_Detail_Analytical Entry_Record_Detail_Analytical = new iCore.Gld.iGld_Entry_Record_Detail_Analytical(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Entry_Record_Detail_Analytical.GetOrigin(
                    RecordQID,
                    SID,
                    ChartQID,
                    AnalyticalQID,
                    AUnitQID,
                    AccountantQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

     
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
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
            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            if (Data[6].Length != 0)
                iAccountQID = new Guid(Data[6]);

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

            iCore.Gld.iGld_Entry_Record_Detail_Analytical Entry_Record_Detail_Analytical = new iCore.Gld.iGld_Entry_Record_Detail_Analytical(Hallmark);

            string iMessageText = "";
            // System.Data.DataTable dataTable = null;

            try
            {
                Entry_Record_Detail_Analytical.GetView(
                   RecordQID,
                    SID,
                    ChartQID,
                    AnalyticalQID,
                    AUnitQID,
                    AccountantQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Record_Detail_Analytical.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Record_Detail_Analytical.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record_Detail_Analytical.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Detail_Analytical_Qry(string[] Credential, string[] Data)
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

            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[6].Length != 0)
                Top = Data[6];

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];


            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];


            System.String Order = null;
            if (Data[9].Length != 0)
                Order = Data[9];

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

            iCore.Gld.iGld_Entry_Record_Detail_Analytical Entry_Record_Detail_Analytical = new iCore.Gld.iGld_Entry_Record_Detail_Analytical(Hallmark);

            try
            {
                Entry_Record_Detail_Analytical.iGld_Entry_Record_Detail_Analytical_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             RecordQID,
             SID,
             ChartQID,
             AnalyticalQID,
             AUnitQID,
             AccountantQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in Entry_Record_Detail_Analytical.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Entry_Record_Detail_Analytical.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Detail_Analytical_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]); 
            
            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

             System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);

            System.Guid? AccountantQID = null;
            if (Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];

            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];

            System.Int32? NoOfRecords = null;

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

            iCore.Gld.iGld_Entry_Record_Detail_Analytical Entry_Record_Detail_Analytical = new iCore.Gld.iGld_Entry_Record_Detail_Analytical(Hallmark);

            try
            {
                Entry_Record_Detail_Analytical.iGld_Entry_Record_Detail_Analytical_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             RecordQID,
             SID,
             ChartQID,
             AnalyticalQID,
             AUnitQID,
             AccountantQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RecordQID": result = true; break;
                case "SID": result = true; break;
                case "ChartQID": result = true; break;
                case "EntryQID": result = true; break;
                case "DetailID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ImpactValue": result = true; break;
                case "ImpactLocalValue": result = true; break;
                case "Balance": result = true; break;
                case "BalanceImpact": result = true; break;
                case "LocalBalance": result = true; break;
                case "LocalBalanceImpact": result = true; break;
                case "ValuePCT": result = true; break;
                case "AccountantQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBalanceImpact": result = true; break;
                case "iLangLocalBalanceImpact": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "AccountantQID_Note": result = true; break;
                case "iLangAccountantQID_Note": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "ChartQID_Name": result = true; break;
                case "iLangChartQID_Name": result = true; break;
                case "RecordQID_Description": result = true; break;
                case "iLangRecordQID_Description": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
