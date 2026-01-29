import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import getOrCreateDB from './models/server/dbSetup'
import getOrCreateStorage from './models/server/storage.setup'
 

export async function proxy(request: NextRequest) {  //its the proxy func that runs everywhere
    
    await Promise.all([
        getOrCreateDB(),
        getOrCreateStorage(),
    ])
  
    return NextResponse.next(); 
}
 
export const config = { //whatever the matcher matches the path the Proxy func will NOT NOT run

    /*match all request paths except for the ones that starts with: 
    - api
    - _next/static
    - _next/image
    - favicon.ico
    for above, proxy wont run
    */
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)"
  ],
}