using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HrO
{
    /// <summary>
    /// Summary description for Transfer
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transfer : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transfer()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ObjectQID": result = true; break;
                case "SID": result = true; break;
                case "DateFrom": result = true; break;
                case "DateTo": result = true; break;
                case "EmployeeQID": result = true; break;
                case "LocationQID": result = true; break;
                case "DepartmentQID": result = true; break;
                case "OutOfService": result = true; break;
                case "ToEmployeeQID": result = true; break;
                case "ToLocationQID": result = true; break;
                case "ToDepartmentQID": result = true; break;
                case "SetOutOfService": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ObjectQID_Name": result = true; break;
                case "iLangObjectQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "iLangDepartmentQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "EmployeeQID_FullName": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "iLangLocationQID_Name": result = true; break;
                case "ToLocationQID_Name": result = true; break;
                case "iLangToLocationQID_Name": result = true; break;
                case "ToEmployeeQID_iUID": result = true; break;
                case "ToEmployeeQID_FullName": result = true; break;
                case "ToDepartmentQID_Name": result = true; break;
                case "iLangToDepartmentQID_Name": result = true; break;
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? ToEmployeeQID = null;
            if (Data[5].Length != 0)
                ToEmployeeQID = new Guid(Data[5]);

            System.Guid? ToLocationQID = null;
            if (Data[6].Length != 0)
                ToLocationQID = new Guid(Data[6]);

            System.Guid? ToDepartmentQID = null;
            if (Data[7].Length != 0)
                ToDepartmentQID = new Guid(Data[7]);


            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Transfer.GetOrigin(
                    ObjectQID,
                    SID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? ToEmployeeQID = null;
            if (Data[5].Length != 0)
                ToEmployeeQID = new Guid(Data[5]);

            System.Guid? ToLocationQID = null;
            if (Data[6].Length != 0)
                ToLocationQID = new Guid(Data[6]);

            System.Guid? ToDepartmentQID = null;
            if (Data[7].Length != 0)
                ToDepartmentQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Transfer.GetView(
                    ObjectQID,
                    SID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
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
        public string iHrO_Transfer_Qry(string[] Credential, string[] Data)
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


            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? ToEmployeeQID = null;
            if (Data[5].Length != 0)
                ToEmployeeQID = new Guid(Data[5]);

            System.Guid? ToLocationQID = null;
            if (Data[6].Length != 0)
                ToLocationQID = new Guid(Data[6]);

            System.Guid? ToDepartmentQID = null;
            if (Data[7].Length != 0)
                ToDepartmentQID = new Guid(Data[7]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[8].Length != 0)
                Top = Data[8];

            System.String Where = null;
            if (Data[9].Length != 0)
                Where = Data[9];

            System.String Keyword = null;
            if (Data[10].Length != 0)
                Keyword = Data[10];


            System.String Order = null;
            if (Data[11].Length != 0)
                Order = Data[11];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);

            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    SID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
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
                #region iHrO_Transfer_Fn_Count  
                TotalRecordsNo = iHrO_Transfer.iHrO_Transfer_Fn_Count(ObjectQID, SID);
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
                #region iHrT_iHrO_Transfer_Sp_Qry_Count  
                iHrO_Transfer.iHrO_Transfer_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ObjectQID,
                                    SID,
                                    EmployeeQID,
                                    LocationQID,
                                    DepartmentQID,
                                    ToEmployeeQID,
                                    ToLocationQID,
                                    ToDepartmentQID,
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


            foreach (System.Data.DataRow dr in iHrO_Transfer.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Transfer.Columns)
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
        public string iHrO_Transfer_Ins(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.DateTime? DateFrom = null;
            if (Data[2].Length != 0)
                DateFrom = Convert.ToDateTime(Data[2]);

            System.DateTime? DateTo = null;
            if (Data[3].Length != 0)
                DateTo = Convert.ToDateTime(Data[3]);

            System.Guid? EmployeeQID = null;
            if (Data[4].Length != 0)
                EmployeeQID = new Guid(Data[4]);

            System.Guid? LocationQID = null;
            if (Data[5].Length != 0)
                LocationQID = new Guid(Data[5]);

            System.Guid? DepartmentQID = null;
            if (Data[6].Length != 0)
                DepartmentQID = new Guid(Data[6]);

            System.Boolean? OutOfService = null;
            if (Data[7].Length != 0)
                OutOfService = Convert.ToBoolean(Data[7]);

            System.Guid? ToEmployeeQID = null;
            if (Data[8].Length != 0)
                ToEmployeeQID = new Guid(Data[8]);

            System.Guid? ToLocationQID = null;
            if (Data[9].Length != 0)
                ToLocationQID = new Guid(Data[9]);

            System.Guid? ToDepartmentQID = null;
            if (Data[10].Length != 0)
                ToDepartmentQID = new Guid(Data[10]);

            System.Boolean? SetOutOfService = null;
            if (Data[11].Length != 0)
                SetOutOfService = Convert.ToBoolean(Data[11]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);

            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref ObjectQID,
                    ref SID,
                    DateFrom,
                    DateTo,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    OutOfService,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
                    SetOutOfService,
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
            result += Get_iHrO_Transfer_Qry(ObjectQID, SID);
            result += "\n}";
            return result;
        }

        string Get_iHrO_Transfer_Qry(System.Guid? ObjectQID, System.Int16? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? EmployeeQID = null;
            System.Guid? LocationQID = null;
            System.Guid? DepartmentQID = null;
            System.Guid? ToEmployeeQID = null;
            System.Guid? ToLocationQID = null;
            System.Guid? ToDepartmentQID = null;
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
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion


            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);

            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Qry(
                      ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    SID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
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


            foreach (System.Data.DataRow dr in iHrO_Transfer.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Transfer.Columns)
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
        public string iHrO_Transfer_upd(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? ObjectQIDOld = null;
            if (Data[1].Length != 0)
                ObjectQIDOld = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.Int16? SIDOld = null;
            if (Data[3].Length != 0)
                SIDOld = Convert.ToInt16(Data[3]);

            System.DateTime? DateFrom = null;
            if (Data[4].Length != 0)
                DateFrom = Convert.ToDateTime(Data[4]);

            System.DateTime? DateTo = null;
            if (Data[5].Length != 0)
                DateTo = Convert.ToDateTime(Data[5]);

            System.Guid? EmployeeQID = null;
            if (Data[6].Length != 0)
                EmployeeQID = new Guid(Data[6]);

            System.Guid? LocationQID = null;
            if (Data[7].Length != 0)
                LocationQID = new Guid(Data[7]);

            System.Guid? DepartmentQID = null;
            if (Data[8].Length != 0)
                DepartmentQID = new Guid(Data[8]);

            System.Boolean? OutOfService = null;
            if (Data[9].Length != 0)
                OutOfService = Convert.ToBoolean(Data[9]);

            System.Guid? ToEmployeeQID = null;
            if (Data[10].Length != 0)
                ToEmployeeQID = new Guid(Data[10]);

            System.Guid? ToLocationQID = null;
            if (Data[11].Length != 0)
                ToLocationQID = new Guid(Data[11]);

            System.Guid? ToDepartmentQID = null;
            if (Data[12].Length != 0)
                ToDepartmentQID = new Guid(Data[12]);

            System.Boolean? SetOutOfService = null;
            if (Data[13].Length != 0)
                SetOutOfService = Convert.ToBoolean(Data[13]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrT-week-Plans";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);

            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    ObjectQIDOld,
                    SID,
                    SIDOld,
                    DateFrom,
                    DateTo,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    OutOfService,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
                    SetOutOfService,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Transfer.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Transfer_Qry(ObjectQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Transfer_del(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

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
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);

            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    SID,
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


            foreach (System.Data.DataRow dr in iHrO_Transfer.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Transfer.Columns)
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

        public string iHrO_Transfer_Qry_Count(string[] Credential, string[] Data)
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
            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? ToEmployeeQID = null;
            if (Data[5].Length != 0)
                ToEmployeeQID = new Guid(Data[5]);

            System.Guid? ToLocationQID = null;
            if (Data[6].Length != 0)
                ToLocationQID = new Guid(Data[6]);

            System.Guid? ToDepartmentQID = null;
            if (Data[7].Length != 0)
                ToDepartmentQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];

            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);
            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                     ObjectQID,
                    SID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    ToEmployeeQID,
                    ToLocationQID,
                    ToDepartmentQID,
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

            foreach (System.Data.DataRow dr in iHrO_Transfer.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Transfer.Columns)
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

        public string iHrO_Transfer_Sp_OutOfService(string[] Credential, string[] Data)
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
            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Int16? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.Boolean? SetOutOfService = null;
            if (Data[2].Length != 0)
                SetOutOfService = Convert.ToBoolean(Data[2]);


            System.Guid? iAccountQID = null;


            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Transferion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.HrO.iHrO_Transfer iHrO_Transfer = new iCore.HR.HrO.iHrO_Transfer(Hallmark);
            try
            {
                iHrO_Transfer.iHrO_Transfer_Sp_OutOfService(
                   iSession,
                   iLang,
                   ref iProcess,
                   ObjectQID,
                   ref SID,
                   SetOutOfService,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in iHrO_Transfer.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Transfer.Columns)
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
    }
}
