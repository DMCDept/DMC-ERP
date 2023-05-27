using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HrE.HR.Att
{
    /// <summary>
    /// Summary description for Activities
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Activities : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Activities()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "Symbol": result = true; break;
                case "TypeQID": result = true; break;
                case "Datepart": result = true; break;
                case "Balance": result = true; break;
                case "BalanceDatepart": result = true; break;
                case "BalancePeriod": result = true; break;
                case "BalanceValue": result = true; break;
                case "MaximumValue": result = true; break;
                case "MinimumValue": result = true; break;
                case "Impact": result = true; break;
                case "BalanceRequestQID": result = true; break;
                case "BalanceFormula": result = true; break;
                case "Interval": result = true; break;
                case "KeepBalance": result = true; break;
                case "KeepBalanceFormula": result = true; break;
                case "ShiftSubstituted": result = true; break;
                case "ElementQID": result = true; break;
                case "SpatialTracking": result = true; break;
                case "ShiftQID": result = true; break;
                case "Verify": result = true; break;
                case "StartPost": result = true; break;
                case "EndPost": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangName": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangSymbol": result = true; break;
                case "iLangDatepart": result = true; break;
                case "iLangBalanceDatepart": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangBalanceFormula": result = true; break;
                case "iLangKeepBalanceFormula": result = true; break;
                case "TypeQID_Name": result = true; break;
                case "iLangTypeQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ShiftQID_Name": result = true; break;
                case "iLangShiftQID_Name": result = true; break;
                case "ElementQID_Name": result = true; break;
                case "iLangElementQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? BalanceRequestQID = null;
            if (Data[2].Length != 0)
                BalanceRequestQID = new Guid(Data[2]);

            System.Guid? ElementQID = null;
            if (Data[3].Length != 0)
                ElementQID = new Guid(Data[3]);

            System.Guid? ShiftQID = null;
            if (Data[4].Length != 0)
                ShiftQID = new Guid(Data[4]);


            System.Guid? iAccountQID = null;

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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Act.GetOrigin(
                    iQID,
                    TypeQID,
                    BalanceRequestQID,
                    ElementQID,
                    ShiftQID,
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? BalanceRequestQID = null;
            if (Data[2].Length != 0)
                BalanceRequestQID = new Guid(Data[2]);

            System.Guid? ElementQID = null;
            if (Data[3].Length != 0)
                ElementQID = new Guid(Data[3]);

            System.Guid? ShiftQID = null;
            if (Data[4].Length != 0)
                ShiftQID = new Guid(Data[4]);


            System.Guid? iAccountQID = null;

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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Act.GetView(
                    iQID,
                    TypeQID,
                    BalanceRequestQID,
                    ElementQID,
                    ShiftQID,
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
        public string HR_Att_Activities_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? ElementQID = null;
            if (Data[2].Length != 0)
                ElementQID = new Guid(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];


            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];


            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];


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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Activities_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    TypeQID,
                    ElementQID,
                    ShiftQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrT_Activities_Fn_Count  
                TotalRecordsNo = Act.iHrT_Activities_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iHrT_Activities_Sp_Qry_Count  
                Act.iHrT_Activities_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     TypeQID,
                                     ElementQID,
                                     ShiftQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Act.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
                    row.Add(dc.ColumnName, fielddata);
                }

                rows.Add(row);
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Activities_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2] != null && Data[2].Length != 0)
                Name = Data[2];


            System.String Description = null;
            if (Data[3] != null && Data[3].Length != 0)
                Description = Data[3];

            System.String Symbol = null;
            if (Data[4] != null && Data[4].Length != 0)
                Symbol = Data[4];


            System.Guid? TypeQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                TypeQID = new Guid(Data[5]);


            System.String Datepart = null;
            if (Data[6] != null && Data[6].Length != 0)
                Datepart = Data[6];

            System.Boolean? Balance = null;
            if (Data[7] != null && Data[7].Length != 0)
                Balance = Convert.ToBoolean(Data[7]);

            System.String BalanceDatepart = null;
            if (Data[8] != null && Data[8].Length != 0)
                BalanceDatepart = Data[8];

            System.String BalancePeriod = null;
            if (Data[9].Length != 0 && Data[9].Length != 0)
                BalancePeriod = Data[9];

            System.Decimal? BalanceValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                BalanceValue = Convert.ToDecimal(Data[10]);

            System.Decimal? MaximumValue = null;
            if (Data[11] != null && Data[11].Length != 0)
                MaximumValue = Convert.ToDecimal(Data[11]);

            System.Decimal? MinimumValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                MinimumValue = Convert.ToDecimal(Data[12]);

            System.String Impact = null;
            if (Data[13] != null && Data[13].Length != 0)
                Impact = Data[13];

            System.Guid? BalanceRequestQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                BalanceRequestQID = new Guid(Data[14]);

            System.String BalanceFormula = null;
            if (Data[15] != null && Data[15].Length != 0)
                BalanceFormula = Data[15];

            System.Decimal? Interval = null;
            if (Data[16] != null && Data[16].Length != 0)
                Interval = Convert.ToDecimal(Data[16]);

            System.Boolean? KeepBalance = null;
            if (Data[17] != null && Data[17].Length != 0)
                KeepBalance = Convert.ToBoolean(Data[17]);

            System.String KeepBalanceFormula = null;
            if (Data[18] != null && Data[18].Length != 0)
                KeepBalanceFormula = Data[18];

            System.Boolean? ShiftSubstituted = null;
            if (Data[19] != null && Data[19].Length != 0)
                ShiftSubstituted = Convert.ToBoolean(Data[19]);

            System.Guid? ElementQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                ElementQID = new Guid(Data[20]);

            System.Boolean? SpatialTracking = null;
            if (Data[21] != null && Data[21].Length != 0)
                SpatialTracking = Convert.ToBoolean(Data[21]);

            System.Guid? ShiftQID = null;
            if (Data[22] != null && Data[22].Length != 0)
                ShiftQID = new Guid(Data[22]);

            System.Boolean? Verify = null;
            if (Data[23] != null && Data[23].Length != 0)
                Verify = Convert.ToBoolean(Data[23]);

            System.Decimal? StartPost = null;
            if (Data[24] != null && Data[24].Length != 0)
                StartPost = Convert.ToDecimal(Data[24]);

            System.Decimal? EndPost = null;
            if (Data[25] != null && Data[25].Length != 0)
                EndPost = Convert.ToDecimal(Data[25]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-Activities";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Activities_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref iQID,
                    iUID,
                    Name,
                    Description,
                    Symbol,
                    TypeQID,
                    Datepart,
                    Balance,
                    BalanceDatepart,
                    BalancePeriod,
                    BalanceValue,
                    MaximumValue,
                    MinimumValue,
                    Impact,
                    BalanceRequestQID,
                    BalanceFormula,
                    Interval,
                    KeepBalance,
                    KeepBalanceFormula,
                    ShiftSubstituted,
                    ElementQID,
                    SpatialTracking,
                    ShiftQID,
                    Verify,
                    StartPost,
                    EndPost,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_Qry(iQID);
            result += "\n}";
            return result;
        }

        string Get_HR_Att_Qry(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? TypeQID = null;
            System.Guid? ElementQID = null;
            System.Guid? ShiftQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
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


            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Activities_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    TypeQID,
                    ElementQID,
                    ShiftQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Act.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Activities_upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Description = null;
            if (Data[4].Length != 0)
                Description = Data[4];

            System.String Symbol = null;
            if (Data[5].Length != 0)
                Symbol = Data[5];

            System.Guid? TypeQID = null;
            if (Data[6].Length != 0)
                TypeQID = new Guid(Data[6]);

            System.String Datepart = null;
            if (Data[7].Length != 0)
                Datepart = Data[7];

            System.Boolean? Balance = null;
            if (Data[8].Length != 0)
                Balance = Convert.ToBoolean(Data[8]);

            System.String BalanceDatepart = null;
            if (Data[9].Length != 0)
                BalanceDatepart = Data[9];
            
            System.String BalancePeriod = null;
            if (Data[10].Length != 0 && Data[10].Length != 0)
                BalancePeriod = Data[10];

            System.Decimal? BalanceValue = null;
            if (Data[11].Length != 0)
                BalanceValue = Convert.ToDecimal(Data[11]);


            System.Decimal? MaximumValue = null;
            if (Data[12].Length != 0)
                MaximumValue = Convert.ToDecimal(Data[12]);

            System.Decimal? MinimumValue = null;
            if (Data[13].Length != 0)
                MinimumValue = Convert.ToDecimal(Data[13]);

            System.String Impact = null;
            if (Data[14].Length != 0)
                Impact = Data[14];

            System.Guid? BalanceRequestQID = null;
            if (Data[15].Length != 0)
                BalanceRequestQID = new Guid(Data[15]);

            System.String BalanceFormula = null;
            if (Data[16].Length != 0)
                BalanceFormula = Data[16];

            System.Decimal? Interval = null;
            if (Data[17].Length != 0)
                Interval = Convert.ToDecimal(Data[17]);

            System.Boolean? KeepBalance = null;
            if (Data[18].Length != 0)
                KeepBalance = Convert.ToBoolean(Data[18]);

            System.String KeepBalanceFormula = null;
            if (Data[19].Length != 0)
                KeepBalanceFormula = Data[19];

            System.Boolean? ShiftSubstituded = null;
            if (Data[20].Length != 0)
                ShiftSubstituded = Convert.ToBoolean(Data[20]);

            System.Guid? ElementQID = null;
            if (Data[21].Length != 0)
                ElementQID = new Guid(Data[21]);

            System.Boolean? SpatialTracking = null;
            if (Data[22].Length != 0)
                SpatialTracking = Convert.ToBoolean(Data[22]);

            System.Guid? ShiftQID = null;
            if (Data[23].Length != 0)
                ShiftQID = new Guid(Data[23]);

            System.Boolean? Verify = null;
            if (Data[24].Length != 0)
                Verify = Convert.ToBoolean(Data[24]);

            System.Decimal? StartPost = null;
            if (Data[25].Length != 0)
                StartPost = Convert.ToDecimal(Data[25]);

            System.Decimal? EndPost = null;
            if (Data[26].Length != 0)
                EndPost = Convert.ToDecimal(Data[26]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrt-Activities";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Activities_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    iQIDOld,
                    iUID,
                    Name,
                    Description,
                    Symbol,
                    TypeQID,
                    Datepart,
                    Balance,
                    BalanceDatepart,
                    BalancePeriod,
                    BalanceValue,
                    MaximumValue,
                    MinimumValue,
                    Impact,
                    BalanceRequestQID,
                    BalanceFormula,
                    Interval,
                    KeepBalance,
                    KeepBalanceFormula,
                    ShiftSubstituded,
                    ElementQID,
                    SpatialTracking,
                    ShiftQID,
                    Verify,
                    StartPost,
                    EndPost,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + Act.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_Qry(iQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Activities_del(string[] Credential, string[] Data)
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

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;

            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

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
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Activities_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    iDeleteRelatedData,
                    iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Act.Columns)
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
        public string HR_Att_Activities_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? ElementQID = null;
            if (Data[2].Length != 0)
                ElementQID = new Guid(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);



            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];

            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];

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
            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);
            try
            {
                Act.iHrT_Activities_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    TypeQID,
                    ElementQID,
                    ShiftQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Act.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrT_Requests_Sp_Cancel(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RequestQID = null;
            if (Data[0].Length != 0)
                RequestQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-Activities";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);

            try
            {
                Act.iHrT_Requests_Sp_Cancel(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref RequestQID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }

            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Act.Columns)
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
        public string iHrT_Requests_Sp_Qry(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            
            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            
            System.Guid? ManagerQID = null;
            if (Data[2].Length != 0 && Data[2] != null)
                ManagerQID = new Guid(Data[2]);

            
            System.Guid? CauseQID = null;
            if (Data[3].Length != 0 && Data[3] != null)
                CauseQID = new Guid(Data[3]);

            
            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            
            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            
            System.Guid? ApproveReasonQID = null;
            if (Data[6].Length != 0)
                ApproveReasonQID = new Guid(Data[6]);

            
            System.Guid? FirstContactQID = null;
            if (Data[7].Length != 0)
                FirstContactQID = new Guid(Data[7]);

            
            System.Guid? FirstApproveReasonQID = null;
            if (Data[8].Length != 0)
                FirstApproveReasonQID = new Guid(Data[8]);

            
            System.Guid? SecondContactQID = null;
            if (Data[9].Length != 0)
                SecondContactQID = new Guid(Data[9]);

            
            System.Guid? SecondApproveReasonQID = null;
            if (Data[10].Length != 0)
                SecondApproveReasonQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];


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

            iCore.HR.Att.iHrT_Activities Act = new iCore.HR.Att.iHrT_Activities(Hallmark);
            System.Data.DataTable actData = new System.Data.DataTable();
            try
            {
                actData = Act.iHrT_Requests_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID, 
                    EmployeeQID,
                    ManagerQID,
                    CauseQID,
                    ActivityQID,
                    ShiftQID,
                    ApproveReasonQID,
                    FirstContactQID,
                    FirstApproveReasonQID,
                    SecondContactQID,
                    SecondApproveReasonQID,
                    iAccountQID,                   
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top, 
                    Where,
                    Keyword,
                    Order);
            }

            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in actData.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in actData.Columns)
                {
                    if (!AcceptRequest(dc.ColumnName))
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

        bool AcceptRequest(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Date": result = true; break;
                case "Admin": result = true; break;
                case "EmployeeQID": result = true; break;
                case "ManagerQID": result = true; break;
                case "CauseQID": result = true; break;
                case "CauseNotes": result = true; break;
                case "ActivityQID": result = true; break;
                case "Datepart": result = true; break;
                case "ShiftQID": result = true; break;
                case "Start": result = true; break;
                case "Value": result = true; break;
                case "End": result = true; break;
                case "Verified": result = true; break;
                case "VerifyNotes": result = true; break;
                case "Approved": result = true; break;
                case "ApproveReasonQID": result = true; break;
                case "ApproveNotes": result = true; break;
                case "Notes": result = true; break;
                case "FirstContactQID": result = true; break;
                case "FirstApproved": result = true; break;
                case "FirstApproveReasonQID": result = true; break;
                case "FirstApproveNotes": result = true; break;
                case "SecondContactQID": result = true; break;
                case "SecondApproved": result = true; break;
                case "SecondApproveReasonQID": result = true; break;
                case "SecondApproveNotes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;   
                case "ShiftQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "EmployeeQID_Name": result = true; break;
                case "ManagerQID_iUID": result = true; break;
                case "CauseQID_Name": result = true; break;
                case "ApproveReasonQID_Name": result = true; break;
                case "FirstApproveReasonQID_Name": result = true; break;
                case "SecondApproveReasonQID_Name": result = true; break;
                case "FirstContactQID_Name": result = true; break;               
                case "SecondContactQID_Name": result = true; break;               
                case "ActivityQID_Name": result = true; break;               
                case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

    }
}

